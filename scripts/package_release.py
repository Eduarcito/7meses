"""Package a deployable source tree without original/private media or Git history."""
import argparse
import json
from pathlib import Path
import zipfile

parser = argparse.ArgumentParser()
parser.add_argument('--output', required=True, type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
output = args.output.resolve()
if output.exists():
    raise SystemExit('Choose a new release filename; existing releases are preserved.')
delivery = json.loads((root / 'src/data/delivery.json').read_text(encoding='utf-8'))
episodes = json.loads((root / 'src/data/episodes.json').read_text(encoding='utf-8'))
required_media = {file for group in delivery.values() for file in group.values()}
required_media |= {'episodes/' + e[key] for e in episodes for key in ('file', 'posterFile')}
required_media |= {'episodes/season-1-preview.mp4', 'favicon.svg', 'robots.txt'}
files = [root / name for name in ['package.json', 'package-lock.json', 'index.html',
         'vite.config.js', 'vercel.json', 'eslint.config.js', 'README.md', '.gitignore', '.vercelignore']]
files += [p for p in (root / 'src').rglob('*') if p.is_file() and 'assets' not in p.relative_to(root / 'src').parts]
files += list((root / 'tests').glob('*.mjs'))
files += [root / 'public/web' / name for name in sorted(required_media)]
for file in files:
    if not file.is_file():
        raise SystemExit(f'Missing deployment file: {file.relative_to(root)}')
output.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(output, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=3) as package:
    for file in files:
        # These media formats are already compressed; avoid needless CPU work.
        compression = zipfile.ZIP_STORED if file.suffix in {'.mp4', '.webp', '.jpg', '.jpeg'} else zipfile.ZIP_DEFLATED
        package.write(file, file.relative_to(root).as_posix(), compress_type=compression)
with zipfile.ZipFile(output) as package:
    assert package.testzip() is None, 'Archive CRC verification failed'
    assert all(not name.startswith(('src/assets/', 'public/memories/', 'public/episodes/', '.git/')) for name in package.namelist())
print(f'Verified {len(files)} files; {output.stat().st_size / 1_000_000:.2f} MB: {output}', flush=True)
