# Generates favicon.ico, apple-touch-icon.png, logo192.png and logo512.png from the seal.
# The same geometry is in public/favicon.svg. Run with: npm run build:favicon   (needs Pillow)
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
INK, PAPER, GOLD = (4, 6, 13), (232, 236, 245), (245, 185, 58)
S = 1024  # supersampled canvas; geometry below is on a 64-unit grid

def seal(bg=None, scale=1.0):
    """The 64-unit seal as an RGBA image. `bg` fills the whole square (for the iOS icon)."""
    img = Image.new("RGBA", (S, S), bg + (255,) if bg else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    u = S / 64 * scale
    o = S * (1 - scale) / 2
    X = lambda v: o + v * u
    d.ellipse([X(0), X(0), X(64), X(64)], fill=INK + (255,))
    d.ellipse([X(3.5), X(3.5), X(60.5), X(60.5)], outline=PAPER + (128,), width=max(1, round(1.6 * u)))
    for x, y, w, h in [(13, 19, 4, 22), (13, 19, 15, 4), (13, 28, 12, 4), (13, 37, 15, 4), (33, 19, 18, 4), (40, 19, 4, 22)]:
        d.rectangle([X(x), X(y), X(x + w), X(y + h)], fill=PAPER + (255,))
    d.rounded_rectangle([X(16), X(46), X(48), X(49)], radius=1.5 * u, fill=GOLD + (255,))
    for cx in (6.5, 57.5):
        d.ellipse([X(cx - 2), X(30), X(cx + 2), X(34)], fill=GOLD + (255,))
    return img

pub = ROOT / "public"
base = seal()
base.resize((256, 256), Image.LANCZOS).save(pub / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
seal(bg=INK, scale=0.82).resize((180, 180), Image.LANCZOS).convert("RGB").save(pub / "apple-touch-icon.png")
base.resize((192, 192), Image.LANCZOS).save(pub / "logo192.png")
base.resize((512, 512), Image.LANCZOS).save(pub / "logo512.png")
print("wrote favicon.ico, apple-touch-icon.png, logo192.png, logo512.png")
