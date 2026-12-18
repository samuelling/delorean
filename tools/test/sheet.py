# Contact sheet: python3 sheet.py OUT.png H in1.png in2.png ...   (top H px of each, side by side)
import sys
from PIL import Image
out, H, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = []
for f in files:
    im = Image.open(f).convert('RGB'); im = im.crop((0, 0, im.width, min(H, im.height)))
    canvas = Image.new('RGB', (im.width, H), (255, 255, 255)); canvas.paste(im, (0, 0)); ims.append(canvas)
W = sum(i.width for i in ims) + 10 * (len(ims) - 1)
sheet = Image.new('RGB', (W, H), (255, 0, 255)); x = 0
for i in ims: sheet.paste(i, (x, 0)); x += i.width + 10
scale = min(1.0, 1560 / W); sheet.resize((int(W * scale), int(H * scale))).save(out)
