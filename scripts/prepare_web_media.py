"""Generate deployment-only media. Never overwrite downloaded originals.

Requires Pillow and imageio-ffmpeg. Run locally before building/deploying when
the source album or recaps change; Vercel only needs the prepared public/web/.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys

parser = argparse.ArgumentParser()
parser.add_argument('--deps', type=Path)
args = parser.parse_args()
if args.deps:
    sys.path.insert(0, str(args.deps.resolve()))
from PIL import Image, ImageOps
import imageio_ffmpeg

root = Path(__file__).resolve().parents[1]
target = root / 'public/web'
target.mkdir(parents=True, exist_ok=True)
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
album = json.loads((root / 'src/data/my-world.json').read_text(encoding='utf-8'))
episodes = json.loads((root / 'src/data/episodes.json').read_text(encoding='utf-8'))

def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()

def image_copy(task):
    key, source, folder = task
    name = f'{folder}/{digest(source)}-web1.webp'
    destination = target / name
    if not destination.exists():
        destination.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(source) as original:
            photo = ImageOps.exif_transpose(original).convert('RGB')
            photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
            # A new image has no EXIF/GPS/XMP or inherited metadata.
            clean = Image.new('RGB', photo.size)
            clean.paste(photo)
            temporary = destination.with_suffix('.part.webp')
            clean.save(temporary, 'WEBP', quality=80, method=4)
            temporary.replace(destination)
    with Image.open(destination) as check:
        if check.getexif() or check.info.get('xmp'):
            raise RuntimeError(f'Metadata remained in {name}')
    return key, name

photo_sources = sorted(path for path in (root / 'src/assets/photos').iterdir()
                       if path.suffix.lower() in {'.jpeg', '.jpg', '.png', '.webp'})
with ThreadPoolExecutor(max_workers=4) as pool:
    photos = dict(pool.map(image_copy, [(p.name, p, 'photos') for p in photo_sources]))
    memories = dict(pool.map(image_copy, [(p['hash'], root / 'public/memories' / p['file'], 'memories')
                                         for p in album if not p.get('existingFile')]))
print(f'Prepared {len(photos)} original photos + {len(memories)} album photos without location metadata.', flush=True)

videos = {}
for source in sorted((root / 'src/assets/videos').glob('*.mp4')):
    name = f'videos/{digest(source)}-web1.mp4'
    destination = target / name
    destination.parent.mkdir(parents=True, exist_ok=True)
    if not destination.exists():
        temporary = destination.with_suffix('.part.mp4')
        command = [ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-i', str(source),
                   '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1', '-map_chapters', '-1',
                   '-vf', "scale=w='min(1280,iw)':h='min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1",
                   '-c:v', 'libx264', '-preset', 'fast', '-crf', '25', '-pix_fmt', 'yuv420p',
                   '-threads', '2', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', str(temporary)]
        print(f'Optimizing {source.name}...', flush=True)
        subprocess.run(command, check=True)
        subprocess.run([ffmpeg, '-v', 'error', '-i', str(temporary), '-f', 'null', '-'], check=True)
        temporary.replace(destination)
    videos[source.name] = name

(target / 'episodes').mkdir(exist_ok=True)
for name in [name for episode in episodes for name in (episode['file'], episode['posterFile'])] + ['season-1-preview.mp4']:
    source = root / 'public/episodes' / name
    destination = target / 'episodes' / name
    if not destination.exists() or digest(source) != digest(destination):
        shutil.copyfile(source, destination)

manifest = {'photos': photos, 'memories': memories, 'videos': videos}
(root / 'src/data/delivery.json').write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
(root / 'src/data/cover.json').write_text(json.dumps({'file': photos['4.jpeg']}, indent=2) + '\n', encoding='utf-8')
total = sum(p.stat().st_size for p in target.rglob('*') if p.is_file())
print(f'Deployment media ready: {total / 1_000_000:.2f} MB. Originals unchanged.', flush=True)
