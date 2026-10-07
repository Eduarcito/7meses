"""Build real, offline MP4 episodes; never change the source photographs.

Dependencies: numpy, Pillow, imageio-ffmpeg. See README for invocation.
Cached scenes make interrupted renders resumable. All months use calendar dates.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import wave

MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
TITLES = ['El comienzo de nosotros', 'Mi persona favorita', 'Qué bonito coincidir', 'Tu sonrisa, mi lugar', 'Las pequeñas cosas', 'Volvería a elegirte', 'Nuestro pequeño gran amor', 'Más capítulos contigo', 'Siempre a tu lado', 'Lo que somos juntos', 'Todo lo que viene', 'Un año de nosotros']
FPS = 24
VERSION = 'loveflix-recap-1'


def run(ffmpeg, args, folder):
    result = subprocess.run([ffmpeg, '-hide_banner', '-loglevel', 'error', '-nostdin', *args], cwd=folder, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if result.returncode:
        raise RuntimeError(result.stderr[-6000:])


def soundtrack(path, episode):
    """Original 16-bar piano-like arpeggios and a soft pad, synthesized offline."""
    import numpy as np
    rate = 44100
    beat = 60 / 76
    length = 64 * beat + 5
    audio = np.zeros(int(length * rate), dtype=np.float32)
    chords = [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 55]]
    transpose = [0, 2, -2, 0, 5, 2, 0, -2, 5, 0, 2, 0][episode - 1]
    motif = [0, 2, 1, 3, 2, 1, 3, 2]

    def note(at, midi, duration, gain, pad=False):
        time = np.arange(int(duration * rate), dtype=np.float32) / rate
        freq = 440 * 2 ** ((midi - 69) / 12)
        if pad:
            signal = np.sin(2 * np.pi * freq * time) + .15 * np.sin(2 * np.pi * freq * 2.001 * time)
            envelope = np.minimum(time / .8, 1) * np.minimum((duration - time) / 1.2, 1)
        else:
            signal = (np.sin(2 * np.pi * freq * time) + .24 * np.sin(2 * np.pi * freq * 2 * time) + .10 * np.sin(2 * np.pi * freq * 3 * time) + .025 * np.sin(2 * np.pi * freq * 4 * time))
            envelope = (1 - np.exp(-time * 120)) * np.exp(-time * 1.6) * np.minimum((duration - time) / .2, 1)
        start = int(at * rate)
        end = min(start + len(time), len(audio))
        audio[start:end] += (gain * signal * envelope)[:end - start]

    for bar in range(16):
        chord = [n + transpose for n in chords[bar % 4]]
        at = bar * 4 * beat
        note(at, chord[0] - 12, 4.8 * beat, .027, True)
        for pitch in chord:
            note(at, pitch, 4.8 * beat, .013, True)
        for step in range(8):
            note(at + step * beat / 2, chord[motif[(step + bar // 4) % 8]] + 12, 2.8, .082 if step % 2 == 0 else .055)
        if bar % 2 == 0:
            note(at + beat, chord[(bar // 2 + episode) % 4] + 24, 3.5, .062)
    stereo = np.column_stack([audio.copy(), audio.copy()])
    for channel, delays in enumerate([[.17, .43, .79], [.23, .51, .91]]):
        for delay, gain in zip(delays, [.22, .13, .07]):
            offset = int(delay * rate)
            stereo[offset:, channel] += audio[:-offset] * gain
    fade = int(2 * rate)
    stereo[:fade] *= np.linspace(0, 1, fade)[:, None]
    stereo[-fade:] *= np.linspace(1, 0, fade)[:, None]
    stereo *= .65 / max(float(np.max(np.abs(stereo))), .001)
    with wave.open(str(path), 'wb') as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(rate)
        output.writeframes((stereo * 32767).astype('<i2').tobytes())


def photo_time(photo, root):
    from PIL import Image
    source = root / 'public/memories' / photo['file'] if not photo.get('existingFile') else root / 'src/assets/photos' / photo['existingFile']
    with Image.open(source) as image:
        exif = image.getexif()
        details = exif.get_ifd(34665) if 34665 in exif else {}
        value = details.get(36867) or exif.get(36867)
        if isinstance(value, bytes):
            value = value.decode('ascii', errors='ignore')
        try:
            value = datetime.strptime(str(value)[:19], '%Y:%m:%d %H:%M:%S').isoformat()
            if value[:10] == photo['takenAt']:
                return value
        except ValueError:
            pass
    return photo['takenAt'] + 'T12:00:00'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--work', type=Path, required=True)
    parser.add_argument('--deps', type=Path)
    parser.add_argument('--months', nargs='*')
    parser.add_argument('--jobs', type=int, default=3)
    args = parser.parse_args()
    if args.deps:
        sys.path.insert(0, str(args.deps.resolve()))
    import imageio_ffmpeg
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    root = args.repo.resolve()
    scratch = args.work.resolve()
    scratch.mkdir(parents=True, exist_ok=True)
    font = Path('C:/Windows/Fonts/segoeui.ttf')
    bold = Path('C:/Windows/Fonts/segoeuib.ttf')
    if not font.exists() or not bold.exists():
        raise RuntimeError('This renderer requires the Windows Segoe UI fonts.')
    album = json.loads((root / 'src/data/my-world.json').read_text(encoding='utf-8'))
    destination = root / 'public/episodes'
    destination.mkdir(parents=True, exist_ok=True)
    index_path = root / 'src/data/episodes.json'
    index = json.loads(index_path.read_text(encoding='utf-8')) if index_path.exists() else []
    encode = ['-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-profile:v', 'main', '-level', '3.1', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-threads', '2', '-video_track_timescale', '12288']

    for number in range(1, 13):
        year = 2025 if number <= 3 else 2026
        month_number = ((number + 8) % 12) + 1
        month = f'{year}-{month_number:02d}'
        if args.months and month not in args.months:
            continue
        photos = [p for p in album if p.get('takenAt', '') and p['takenAt'].startswith(month)]
        photos.sort(key=lambda p: (photo_time(p, root), p['hash']))
        if not photos:
            print(f'SKIP {month}: no dated photos', flush=True)
            continue
        seconds = 5 if len(photos) <= 12 else 4 if len(photos) <= 35 else 3
        month_label = f'{MONTHS[month_number - 1].capitalize()} de {year}'
        plan = {'version': VERSION, 'month': month, 'photos': [p['hash'] for p in photos], 'secondsPerPhoto': seconds, 'fps': FPS}
        fingerprint = hashlib.sha256(json.dumps(plan, sort_keys=True).encode()).hexdigest()[:12]
        folder = scratch / f'{month}-{fingerprint}'
        folder.mkdir(exist_ok=True)
        shutil.copyfile(font, folder / 'regular.ttf')
        shutil.copyfile(bold, folder / 'bold.ttf')
        (folder / 'plan.json').write_text(json.dumps(plan, indent=2), encoding='utf-8')
        file_name = f's01e{number:02d}-{month}-{fingerprint}.mp4'
        target = destination / file_name
        duration = 4 + len(photos) * seconds + 4
        print(f'EPISODE {number:02d} | {month} | {len(photos)} photos | {duration}s', flush=True)

        def text_filter(text, size, x, y, color='white', font_file='regular.ttf'):
            return f"drawtext=fontfile={font_file}:text='{text}':fontsize={size}:fontcolor={color}:x={x}:y={y}:shadowcolor=black@0.45:shadowx=1:shadowy=2"

        def title_card(name, closing=False):
            output = folder / f'{name}.mp4'
            if output.exists():
                return output
            partial = folder / f'{name}.part.mp4'
            line1 = 'CONTINUARÁ' if closing else month_label
            line2 = 'Nuestra historia sigue.' if closing else TITLES[number - 1]
            filters = ['drawbox=x=100:y=160:w=4:h=375:color=0xe50914:t=fill',
                       text_filter('LOVEFLIX ORIGINAL', 24, 135, 170, '0xe50914', 'bold.ttf'),
                       text_filter(f'TEMPORADA 1  /  CAPÍTULO {number:02d}', 22, 135, 238),
                       text_filter(line1, 64, 132, 294, font_file='bold.ttf'),
                       text_filter(line2, 30, 135, 387),
                       text_filter('Elizabeth & Eduardo', 22, 135, 472, '0xc8b8b0'),
                       'fade=t=in:st=0:d=0.65', 'fade=t=out:st=3.4:d=0.6']
            run(ffmpeg, ['-y', '-f', 'lavfi', '-i', 'color=c=0x141214:s=1280x720:r=24:d=4', '-vf', ','.join(filters), '-frames:v', '96', *encode, str(partial)], folder)
            partial.replace(output)
            return output

        def render_photo(item):
            position, photo = item
            output = folder / f'photo-{position:04d}.mp4'
            if output.exists():
                return output
            partial = folder / f'photo-{position:04d}.part.mp4'
            source = root / 'public/memories' / photo['file'] if not photo.get('existingFile') else root / 'src/assets/photos' / photo['existingFile']
            frames = seconds * FPS
            zoom = f'1.035-0.025*on/{frames-1}' if position % 2 else f'1.01+0.025*on/{frames-1}'
            date = datetime.strptime(photo['takenAt'], '%Y-%m-%d')
            label = f'{date.day} de {MONTHS[date.month-1]} de {date.year}'
            filters = (
                '[0:v]split=2[back][front];'
                '[back]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,gblur=sigma=28,eq=brightness=-0.28:saturation=0.65[bg];'
                '[front]scale=1160:568:force_original_aspect_ratio=decrease:force_divisible_by=2[fg];'
                '[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1,scale=1920:1080,'
                f"zoompan=z='{zoom}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={frames}:s=1280x720:fps={FPS},"
                'drawbox=x=0:y=0:w=iw:h=62:color=black@0.35:t=fill,'
                'drawbox=x=0:y=650:w=iw:h=70:color=black@0.45:t=fill,'
                + text_filter('LOVEFLIX', 22, 36, 20, '0xe50914', 'bold.ttf') + ','
                + text_filter(f'T1 · E{number:02d}   {month_label}', 18, 'w-tw-36', 22) + ','
                + text_filter(label, 22, 36, 674) + ','
                + text_filter(f'{position + 1} / {len(photos)}', 18, 'w-tw-36', 677) + ','
                + f'fade=t=in:st=0:d=0.22,fade=t=out:st={seconds-.22}:d=0.22,format=yuv420p[v]'
            )
            run(ffmpeg, ['-y', '-threads', '1', '-i', str(source), '-filter_complex_threads', '1', '-filter_complex', filters, '-map', '[v]', '-frames:v', str(frames), *encode, str(partial)], folder)
            partial.replace(output)
            return output

        if not target.exists():
            intro = title_card('intro')
            outro = title_card('outro', True)
            rendered = []
            with ThreadPoolExecutor(max_workers=args.jobs) as pool:
                for position, output in enumerate(pool.map(render_photo, enumerate(photos)), 1):
                    rendered.append(output)
                    if position % 20 == 0 or position == len(photos):
                        print(f'  {month}: rendered {position}/{len(photos)}', flush=True)
            concat = folder / 'scenes.txt'
            concat.write_text('\n'.join(f"file '{path.name}'" for path in [intro, *rendered, outro]) + '\n', encoding='utf-8')
            music = folder / 'music.wav'
            soundtrack(music, number)
            pending = folder / 'complete.mp4'
            run(ffmpeg, ['-y', '-f', 'concat', '-safe', '0', '-i', str(concat), '-stream_loop', '-1', '-i', str(music), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-af', f'afade=t=in:st=0:d=2,afade=t=out:st={duration-3}:d=3', '-t', str(duration), '-movflags', '+faststart', str(pending)], folder)
            # Decode the complete result before making it available to the site.
            run(ffmpeg, ['-i', str(pending), '-v', 'error', '-f', 'null', '-'], folder)
            shutil.copyfile(pending, target)
        poster_name = target.stem + '.jpg'
        poster = destination / poster_name
        if not poster.exists():
            poster_time = 4 + (len(photos) // 2) * seconds + seconds / 2
            run(ffmpeg, ['-y', '-ss', str(poster_time), '-i', str(target), '-frames:v', '1', '-vf', 'scale=640:360', '-q:v', '3', str(poster)], folder)
        entry = {'id': f'recap-{month}', 'episode': number, 'month': month, 'monthLabel': month_label, 'title': TITLES[number-1], 'file': file_name, 'posterFile': poster_name, 'coverHash': photos[len(photos)//2]['hash'], 'photoCount': len(photos), 'duration': duration, 'photoHashes': plan['photos'], 'music': 'Instrumental original sintetizada para LOVEFLIX', 'renderVersion': VERSION}
        index = [item for item in index if item['month'] != month] + [entry]
        index.sort(key=lambda item: item['episode'])
        index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'DONE {month}: {target.stat().st_size / 1e6:.1f} MB', flush=True)


if __name__ == '__main__':
    main()
