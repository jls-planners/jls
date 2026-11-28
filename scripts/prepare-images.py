"""Regenerate the web images in public/ from the originals in brand/.

    python scripts/prepare-images.py

Needs Pillow and NumPy (pip install pillow numpy).
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / 'brand'
PUBLIC = ROOT / 'public'
IMAGES = PUBLIC / 'images'

# Same values as the tokens in src/styles/global.css.
BG = (250, 248, 245, 255)
NAVY = (27, 31, 107)
ORANGE = (228, 86, 15)
MAROON = (138, 28, 20)
MUTED = (92, 90, 87)
LINE = (230, 225, 217)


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

    share_image(full)


def font(size, weight):
    f = ImageFont.truetype(str(BRAND / 'fonts' / 'Manrope-Variable.ttf'), size)
    f.set_variation_by_axes([weight])
    return f


def wrap(draw, text, f, width):
    lines, line = [], ''
    for word in text.split():
        test = f'{line} {word}'.strip()
        if draw.textlength(test, font=f) <= width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    return lines + [line]


def share_image(logo):
    """1200x630 link preview: the engineer's photo as the background, him on the right,
    fading on the left into the site's cream background under the logo, services and phone.
    Text uses the site's own colours (src/styles/global.css)."""
    W, H = 1200, 630
    INK = (20, 20, 20)
    WHITE = (255, 255, 255)

    photo = Image.open(BRAND / 'jagadeeshwar-original.png').convert('RGBA')
    photo = photo.resize((W, round(photo.height * W / photo.width)), Image.LANCZOS)
    og = photo.crop((0, 0, W, H))

    # Cream behind the text, easing into the photo over a long smootherstep ramp.
    # The ramp's far edge bows into an arc (reaching furthest at mid-height) so there
    # is no straight seam, and it dies out before it reaches him.
    xs = np.arange(W)[None, :]
    ys = ((np.arange(H)[:, None] - H / 2) / (H / 2)) ** 2
    solid, clear = 440 - 80 * ys, 960 - 140 * ys
    ramp = np.clip((clear - xs) / (clear - solid), 0, 1)
    ramp = ramp ** 3 * (ramp * (ramp * 6 - 15) + 10)
    fade = Image.new('RGBA', (W, H), BG)
    fade.putalpha(Image.fromarray((ramp * 255).astype(np.uint8)))
    og.alpha_composite(fade)

    d = ImageDraw.Draw(og)
    d.rectangle((0, H - 12, W, H), fill=ORANGE)

    x, text_w = 64, 560
    eyebrow, head, body = font(20, 700), font(44, 800), font(24, 500)
    lines = wrap(d, 'Building permission, LRS, BRS and layout plans', head, text_w)

    lg = logo.copy()
    lg.thumbnail((180, 124), Image.LANCZOS)
    block = lg.height + 32 + 28 + 20 + len(lines) * 56 + 18 + 36 + 30 + 64
    y = (H - 12 - block) // 2

    og.alpha_composite(lg, (x, y))
    y += lg.height + 32
    # Eyebrow as on the site: a short orange rule, then the label.
    d.rounded_rectangle((x, y + 9, x + 24, y + 11), radius=1, fill=ORANGE)
    d.text((x + 36, y), 'GWMC & KUDA LICENSED TECHNICAL PERSON', font=eyebrow, fill=MAROON)
    y += 28 + 20
    for ln in lines:
        d.text((x, y), ln, font=head, fill=NAVY)
        y += 56
    y += 18
    name = 'Er. Gorantala Jagadeeshwar'
    name_font = font(24, 800)
    d.text((x, y), name, font=name_font, fill=INK)
    d.text((x + d.textlength(name, font=name_font), y), ' · Hanumakonda', font=body, fill=MUTED)
    y += 36 + 30

    label = 'Call / WhatsApp  99596 88558'
    pill = font(26, 700)
    pw = d.textlength(label, font=pill) + 56
    d.rounded_rectangle((x, y, x + pw, y + 64), radius=32, fill=NAVY)
    d.text((x + 28, y + 32), label, font=pill, fill=WHITE, anchor='lm')

    og.convert('RGB').save(PUBLIC / 'og-image.jpg', quality=88, optimize=True)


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
