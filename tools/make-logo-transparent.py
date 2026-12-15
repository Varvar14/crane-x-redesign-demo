from PIL import Image
from pathlib import Path

src = Path(r"C:\Users\Galaxy\Desktop\Gemini project\crane-x-redesign-demo\assets\img\logo-ikscrane-x.jpg")
out = Path(r"C:\Users\Galaxy\Desktop\Gemini project\crane-x-redesign-demo\assets\img\logo.png")
fav = Path(r"C:\Users\Galaxy\Desktop\Gemini project\crane-x-redesign-demo\assets\img\favicon.png")

im = Image.open(src).convert("RGBA")
pixels = im.load()
w, h = im.size
for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        mx = min(r, g, b)
        # Pure / near white -> fully transparent
        if r >= 248 and g >= 248 and b >= 248:
            pixels[x, y] = (255, 255, 255, 0)
        elif r >= 238 and g >= 238 and b >= 238 and abs(r - g) < 8 and abs(g - b) < 8:
            # Soft anti-aliased edge on white
            t = (mx - 238) / 10.0
            alpha = int(255 * (1.0 - max(0.0, min(1.0, t))))
            pixels[x, y] = (r, g, b, alpha)

bbox = im.getbbox()
if bbox:
    im = im.crop(bbox)

im.save(out, "PNG")
print("logo", out, im.size)

small = im.copy()
small.thumbnail((128, 128), Image.Resampling.LANCZOS)
small.save(fav, "PNG")
print("favicon", fav)
