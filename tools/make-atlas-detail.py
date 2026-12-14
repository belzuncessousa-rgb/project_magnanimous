"""Bake the close atlas at eight pixels per survey unit. Run from the game directory with Pillow."""
from pathlib import Path
from PIL import Image, ImageChops, ImageOps, ImageStat

atlas = Image.open("public/map/arvane-terrain-art.png").convert("RGB")
relief = Image.open("art-review/maps/relief-material.webp").convert("L")
out = Path("public/map/detail")
out.mkdir(exist_ok=True)

# Two reflected periods keep the lighting continuous across texture and export boundaries.
def reflected(material):
    w, h = material.size
    result = Image.new("L", (2*w, 2*h))
    result.paste(material, (0, 0))
    result.paste(ImageOps.mirror(material), (w, 0))
    result.paste(ImageOps.flip(result.crop((0, 0, 2*w, h))), (0, h))
    return result

def sample(material, x, y, w, h):
    result = Image.new("L", (w, h))
    for top in range(-(y % material.height), h, material.height):
        for left in range(-(x % material.width), w, material.width):
            result.paste(material, (left, top))
    return result

# The painting supplies the broad landforms and colour. Blend two independent scales of
# engraved relief. The water mask follows the painted rivers as well as the coastline.
broad = reflected(relief.resize((690, 690), Image.Resampling.LANCZOS))
fine = reflected(relief.rotate(90).resize((284, 284), Image.Resampling.LANCZOS))
midgray = round(ImageStat.Stat(relief).mean[0])
cols, rows = 8, 10
width, height = 800, 896
for row in range(rows):
    for col in range(cols):
        # One shared survey pixel at each internal edge avoids hairlines under fractional SVG zoom.
        w = width + int(col + 1 < cols)
        h = height + int(row + 1 < rows)
        x, y = col*width, row*height
        sx, sy = atlas.width/(cols*width), atlas.height/(rows*height)
        base = atlas.resize((w, h), Image.Resampling.LANCZOS, (x*sx, y*sy, (x+w)*sx, (y+h)*sy))
        red, green, blue = base.split()
        land = ImageChops.subtract(green, blue).point(lambda n: min(255, max(0, (n-7)*9)))
        detail = Image.blend(sample(broad, x, y, w, h), sample(fine, x+113, y+91, w, h), .30)
        # Neutralise local tone so the added relief never repaints the source's broad shadows.
        shaded = ImageChops.add(base, detail.convert("RGB"), offset=-midgray)
        tile = Image.composite(shaded, base, land)
        tile.save(out / f"{col}-{row}.webp", quality=86, method=5)
