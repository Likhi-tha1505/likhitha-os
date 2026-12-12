from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "frontend" / "public" / "assets" / "character"
OUTPUT.mkdir(parents=True, exist_ok=True)

size = (768, 768)
image = Image.new("RGBA", size, (8, 8, 23, 255))
draw = ImageDraw.Draw(image)

draw.ellipse((84, 84, 684, 684), fill=(16, 16, 43, 255), outline=(139, 92, 246, 255), width=5)
draw.ellipse((294, 110, 474, 290), fill=(196, 181, 253, 255), outline=(84, 38, 168, 255), width=8)
draw.ellipse((250, 260, 518, 520), fill=(8, 8, 23, 255), outline=(139, 92, 246, 255), width=10)
draw.ellipse((280, 290, 488, 450), fill=(196, 181, 253, 255))
draw.ellipse((326, 336, 352, 362), fill=(18, 18, 36, 255))
draw.ellipse((416, 336, 442, 362), fill=(18, 18, 36, 255))
draw.arc((346, 375, 422, 420), 10, 170, fill=(84, 38, 168, 255), width=5)

draw.rounded_rectangle((292, 490, 476, 650), radius=54, fill=(84, 38, 168, 255), outline=(196, 181, 253, 255), width=6)
draw.rounded_rectangle((330, 520, 438, 588), radius=16, fill=(16, 16, 43, 255), outline=(96, 165, 250, 255), width=5)
draw.ellipse((374, 540, 394, 560), fill=(96, 165, 250, 255))

image.convert("RGB").save(OUTPUT / "mini-likhitha-preview.webp", "WEBP", quality=88)
image.convert("RGBA").save(OUTPUT / "mini-likhitha-fallback.png", "PNG")
print("Generated character preview and fallback image")
