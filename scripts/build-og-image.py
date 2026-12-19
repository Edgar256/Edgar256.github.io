# Generates public/og-image.jpg (1200x630), the preview shown when the site is shared on
# WhatsApp, LinkedIn, X and similar. Run with: npm run build:og   (needs Pillow)
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
BG, ACCENT, TEXT, MUTED, LINE = (11, 16, 32), (245, 185, 58), (232, 236, 245), (138, 148, 173), (36, 48, 80)

def font(size, bold=False):
    # Avenir Next ships with macOS; in the .ttc, face 8 is Heavy, 2 is Demi Bold and 7 is Regular
    return ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", size, index=8 if bold else 7)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

# soft accent glow behind the photo
glow = Image.new("RGB", (W, H), BG)
gd = ImageDraw.Draw(glow)
gd.ellipse([700, 40, 1180, 520], fill=(48, 40, 22))
from PIL import ImageFilter
img = Image.blend(img, glow.filter(ImageFilter.GaussianBlur(80)), 0.9)
d = ImageDraw.Draw(img)

# photo, rounded, with the offset accent shadow used on the site
S = 400
photo = Image.open(ROOT / "public/images/edgar-hero.jpg").convert("RGB").resize((S, S), Image.LANCZOS)
mask = Image.new("L", (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=36, fill=255)
px, py = 740, 115
d.rounded_rectangle([px + 14, py + 14, px + S + 14, py + S + 14], radius=36, fill=(88, 70, 30))
img.paste(photo, (px, py), mask)

# text
d.text((70, 120), "Kampala, Uganda", font=font(30), fill=ACCENT)
d.text((70, 175), "Edgar", font=font(88, True), fill=TEXT)
d.text((70, 265), "Tinkamanyire", font=font(88, True), fill=TEXT)
d.text((70, 385), "Senior FullStack Software Engineer", font=font(33, True), fill=ACCENT)
d.text((70, 445), "NestJS  ·  TypeScript  ·  React  ·  AWS", font=font(30), fill=MUTED)
d.text((70, 510), "Secure products. Agile teams that ship.", font=font(30), fill=TEXT)
d.line([70, 570, 1130, 570], fill=LINE, width=2)
d.text((70, 582), "edgar256.github.io", font=font(24), fill=MUTED)

out = ROOT / "public/og-image.jpg"
img.save(out, quality=86, optimize=True)
print(f"wrote {out} ({out.stat().st_size // 1024} KB)")
