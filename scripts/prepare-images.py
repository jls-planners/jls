"""Regenerate the web images in public/ from the originals in brand/.

    python scripts/prepare-images.py

Needs Pillow and NumPy (pip install pillow numpy).
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / 'brand'
PUBLIC = ROOT / 'public'
IMAGES = PUBLIC / 'images'


def logo_set():
    """Cut the logo out of its checkered background and build the logo, mark, icons and share image."""
    im = np.asarray(Image.open(BRAND / 'logo-reference.png').convert('RGB')).astype(float)
    alpha = np.clip((232 - im.min(axis=2)) / (232 - 20), 0, 1)
    alpha[alpha < 0.06] = 0
    safe = np.where(alpha > 0, alpha, 1)[..., None]
    rgb = np.clip((im - (1 - alpha[..., None]) * 255) / safe, 0, 255)
    img = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8))

    full = img.crop(img.getbbox())
    full.thumbnail((900, 900), Image.LANCZOS)
    full.save(IMAGES / 'jls-logo.png', optimize=True)

    mark = img.crop((0, 0, img.width, 545))
    mark = mark.crop(mark.getbbox())
    mark.thumbnail((600, 600), Image.LANCZOS)
    mark.save(IMAGES / 'jls-mark.png', optimize=True)

    for size, name in [(64, 'favicon.png'), (180, 'apple-touch-icon.png')]:
        tile = Image.new('RGBA', (size, size), (255, 255, 255, 255))
        m = mark.copy()
        m.thumbnail((int(size * 0.9), int(size * 0.9)), Image.LANCZOS)
        tile.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
        tile.save(PUBLIC / name)

    og = Image.new('RGBA', (1200, 630), (250, 248, 245, 255))
    f = full.copy()
    f.thumbnail((700, 500), Image.LANCZOS)
    og.alpha_composite(f, ((1200 - f.width) // 2, (630 - f.height) // 2))
    og.convert('RGB').save(PUBLIC / 'og-image.jpg', quality=88)


def engineer_photos():
    """Wide portrait for the hero card cover and a square face crop for avatars."""
    im = Image.open(BRAND / 'jagadeeshwar-original.png').convert('RGB')
    cover = im.crop((1300, 0, 2752, 1100))
    cover.thumbnail((1200, 1200), Image.LANCZOS)
    cover.save(IMAGES / 'engineer-cover.jpg', quality=82, optimize=True, progressive=True)
    cover.save(IMAGES / 'engineer-cover.webp', quality=80)
    im.crop((1704, 120, 2404, 820)).resize((320, 320), Image.LANCZOS).save(IMAGES / 'engineer.jpg', quality=85, optimize=True)


if __name__ == '__main__':
    IMAGES.mkdir(parents=True, exist_ok=True)
    logo_set()
    engineer_photos()
    print('Images written to', PUBLIC)
