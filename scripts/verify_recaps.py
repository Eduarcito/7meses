"""Verify complete monthly coverage, MP4 format, durations and non-silent audio."""
import argparse
import json
from pathlib import Path
import re
import struct
import subprocess
import sys


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--deps', type=Path)
    args = parser.parse_args()
    if args.deps:
        sys.path.insert(0, str(args.deps.resolve()))
    import imageio_ffmpeg
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    root = args.repo.resolve()
    photos = json.loads((root / 'src/data/my-world.json').read_text(encoding='utf-8'))
    episodes = json.loads((root / 'src/data/episodes.json').read_text(encoding='utf-8'))
    assert len(episodes) == 12, f'Expected 12 chapters, found {len(episodes)}'
    all_hashes = []
    total_bytes = 0
    total_duration = 0
    photo_by_hash = {photo['hash']: photo for photo in photos}
    for number, episode in enumerate(episodes, 1):
        month_number = ((number + 8) % 12) + 1
        month = f'{2025 if number <= 3 else 2026}-{month_number:02d}'
        assert episode['episode'] == number and episode['month'] == month
        expected = {photo['hash'] for photo in photos if photo.get('takenAt') and photo['takenAt'].startswith(month)}
        hashes = episode['photoHashes']
        assert len(hashes) == len(set(hashes)) == episode['photoCount']
        assert set(hashes) == expected, f'Incorrect or missing photos in {month}'
        dates = [photo_by_hash[digest]['takenAt'] for digest in hashes]
        assert dates == sorted(dates), f'Photos are not in date order in {month}'
        assert episode['coverHash'] in expected
        all_hashes.extend(hashes)
        path = root / 'public/episodes' / episode['file']
        assert path.is_file() and path.stat().st_size > 1000
        assert (root / 'public/episodes' / episode['posterFile']).is_file(), 'Missing episode poster'
        total_bytes += path.stat().st_size
        boxes = []
        with path.open('rb') as video:
            while header := video.read(8):
                size, kind = struct.unpack('>I4s', header)
                header_size = 8
                if size == 1:
                    size = struct.unpack('>Q', video.read(8))[0]
                    header_size = 16
                boxes.append(kind)
                if size == 0:
                    break
                assert size >= header_size
                video.seek(size - header_size, 1)
        assert boxes.index(b'moov') < boxes.index(b'mdat'), 'MP4 is not ready for progressive playback'
        result = subprocess.run([ffmpeg, '-hide_banner', '-nostdin', '-i', str(path), '-vn', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace')
        assert result.returncode == 0, result.stderr[-3000:]
        log = result.stderr
        assert 'Video: h264' in log and 'Audio: aac' in log and '1280x720' in log and '24 fps' in log
        duration = re.search(r'Duration: (\d+):(\d+):([\d.]+)', log)
        seconds = int(duration[1]) * 3600 + int(duration[2]) * 60 + float(duration[3])
        assert abs(seconds - episode['duration']) < .15, (month, seconds, episode['duration'])
        peak = re.search(r'max_volume: (-?[\d.]+) dB', log)
        assert peak and -40 < float(peak[1]) < -.1, f'Silent or clipping soundtrack in {month}'
        total_duration += episode['duration']
        print(f'PASS {month}: {len(hashes)} photos, {seconds:.2f}s, stereo AAC / H.264 HD, peak {peak[1]} dB', flush=True)
    expected_total = sum(1 for photo in photos if photo.get('takenAt') and '2025-10-01' <= photo['takenAt'] < '2026-10-01')
    assert len(all_hashes) == len(set(all_hashes)) == expected_total
    print(f'PASS COMPLETE: 12 chapters / {expected_total} photos / {total_duration}s / {total_bytes / 1e6:.2f} MB', flush=True)


if __name__ == '__main__':
    main()
