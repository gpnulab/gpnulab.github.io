"""Generate homepage previews from the original screenshots (requires Pillow)."""
import json
from pathlib import Path
from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parents[1] / 'docs/public'

manifest = PUBLIC.parent / '.vitepress/theme/gallery-images.json'
collections = json.loads(manifest.read_text())
output = PUBLIC / 'gallery'
output.mkdir(exist_ok=True)
for collection in collections:
    folder = collection['directory']
    for index, (name, _title) in enumerate(collection['files'], 1):
        with Image.open(PUBLIC / folder / name) as source:
            preview = ImageOps.exif_transpose(source).convert('RGB')
            preview.thumbnail((800, 560), Image.Resampling.LANCZOS)
            preview.save(output / f'{folder}-{index}.webp', quality=82, method=6)
print(f"Generated {sum(len(c['files']) for c in collections)} gallery previews.")
