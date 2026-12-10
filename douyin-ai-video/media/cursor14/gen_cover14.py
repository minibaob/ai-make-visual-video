#!/usr/bin/env python3
"""Vertical cover for Douyin AI video 14 (Cursor -> Grok Build). 1080x1920.
Dark terminal style: rename announcement photo as a mid-band strip,
cyan outline pill, white headline + yellow key phrase, three short lines
card, yellow '每天一个可视化概念' pill at bottom (cover only).
No group hook anywhere."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter, ImageOps

HOME = os.path.expanduser("~")
OUT_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/cursor14")
SHOTS = os.path.join(OUT_DIR, "shots")

W, H = 1080, 1920
CYAN = "#58C4DD"
YELLOW = "#FFD93D"
WHITE = "#F8FAFC"
DOT = "#232838"

BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"


def font(size):
    return ImageFont.truetype(BOLD, size, index=0)


def text_w(draw, s, f):
    return draw.textlength(s, font=f)


im = Image.new("RGB", (W, H), (14, 17, 26))
d = ImageDraw.Draw(im, "RGBA")

for x in range(45, W, 90):
    for y in range(45, H, 90):
        d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=DOT)

LX = 80

# top-left pill
f_pill = font(40)
w = text_w(d, "AI · 上车合集", f_pill) + 72
d.rounded_rectangle([LX, 100, LX + w, 100 + 76], radius=38, outline=CYAN, width=4)
d.text((LX + w / 2, 100 + 38), "AI · 上车合集", font=f_pill, fill=CYAN, anchor="mm")

# headline
d.text((LX, 330), "Cursor 改名了", font=font(104), fill=WHITE, anchor="ls")
d.text((LX, 480), "20美元变8美元", font=font(104), fill=YELLOW, anchor="ls")

# photo strip: rename announcement photo
photo = Image.open(os.path.join(SHOTS, "rename-photo.png")).convert("RGB")
# rename-photo.png still carries a sliver of the "Read changelog" link row
# at its top edge; trim 25px off the top before fitting.
photo = photo.crop((0, 25, photo.width, photo.height))
photo = ImageOps.fit(photo, (920, 540), method=Image.LANCZOS)
mask = Image.new("L", (920, 540), 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle([0, 0, 920, 540], radius=24, fill=255)
im.paste(photo, (80, 620), mask)
d.rectangle([80, 620, 1000, 1160], outline=(35, 40, 57, 255), width=3)

# three-line card
card_x0, card_y0, card_x1, card_y1 = 80, 1240, 1000, 1620
d.rounded_rectangle([card_x0, card_y0, card_x1, card_y1], radius=24,
                    fill=(17, 20, 31, 235), outline=(35, 40, 57, 255), width=3)
lines = [
    ("现在叫 Grok Build", WHITE, 44),
    ("免费版零元就能用", WHITE, 44),
    ("Plus 每月 8 美元", YELLOW, 44),
]
y = card_y0 + 62
for text, color, size in lines:
    d.text((card_x0 + 44, y), text, font=font(size), fill=color, anchor="ls")
    y += 100

# bottom yellow pill
f_bot = font(44)
label = "每天一个可视化概念"
w2 = text_w(d, label, f_bot) + 88
x0 = (W - w2) / 2
d.rounded_rectangle([x0, 1740, x0 + w2, 1740 + 84], radius=42, fill=YELLOW)
d.text((W / 2, 1740 + 42), label, font=f_bot, fill="#11141F", anchor="mm")

out = os.path.join(OUT_DIR, "cursor14-cover-1080x1920.png")
im.save(out)
print("saved", out)
