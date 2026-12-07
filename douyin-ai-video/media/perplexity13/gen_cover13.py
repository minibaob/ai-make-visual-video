#!/usr/bin/env python3
"""Landscape cover for Douyin AI video 13 (Perplexity Model Council). 1920x1080.
Dark terminal style: user's picker screenshot (dark) as dimmed/blurred
background, cyan outline pill, white headline + yellow key phrase,
three short lines card, yellow '每天一个可视化概念' pill at bottom
(cover only). No group hook anywhere."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter, ImageOps

HOME = os.path.expanduser("~")
OUT_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/perplexity13")
PUB = os.path.join(HOME, "workspace/douyin-ai-video/perplexity13-remotion/public")

W, H = 1920, 1080
CYAN = "#58C4DD"
YELLOW = "#FFD93D"
WHITE = "#F8FAFC"
DOT = "#181B28"

BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
REG = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"


def font(path, size):
    return ImageFont.truetype(path, size, index=0)


def text_w(draw, s, f):
    return draw.textlength(s, font=f)


# background: user's dark picker screenshot, fit-cropped, blurred + dimmed
bg = Image.open(os.path.join(PUB, "picker.jpg")).convert("RGB")
bg = ImageOps.fit(bg, (W, H), method=Image.LANCZOS)
bg = bg.filter(ImageFilter.GaussianBlur(10))
bg = ImageEnhance.Brightness(bg).enhance(0.55)
bg = ImageEnhance.Color(bg).enhance(0.7)
im = bg.convert("RGB")
veil = Image.new("RGB", (W, H), (10, 10, 15))
im = Image.blend(im, veil, 0.35)
d = ImageDraw.Draw(im, "RGBA")

for x in range(45, W, 90):
    for y in range(45, H, 90):
        d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=DOT)

LX = 110

# top-left pill
f_pill = font(BOLD, 44)
w = text_w(d, "AI · 上车合集", f_pill) + 80
d.rounded_rectangle([LX, 92, LX + w, 92 + 84], radius=42, outline=CYAN, width=4)
d.text((LX + w / 2, 92 + 42), "AI · 上车合集", font=f_pill, fill=CYAN, anchor="mm")

# headline
d.text((LX, 310), "一个问题三个答案", font=font(BOLD, 96), fill=WHITE, anchor="ls")
d.text((LX, 480), "Perplexity", font=font(BOLD, 104), fill=WHITE, anchor="ls")
d.text((LX, 650), "Max 200 美元才有", font=font(BOLD, 104), fill=YELLOW, anchor="ls")

# right card: three short lines
card_x0, card_y0, card_x1, card_y1 = 1180, 300, 1810, 640
d.rounded_rectangle([card_x0, card_y0, card_x1, card_y1], radius=24,
                    fill=(17, 20, 31, 235), outline=(35, 40, 57, 255), width=3)
lines = [
    ("三个模型同时回答", WHITE, 40),
    ("一致分歧都标出", WHITE, 44),
    ("免费版先试试", YELLOW, 44),
]
y = card_y0 + 56
for text, color, size in lines:
    d.text((card_x0 + 44, y), text, font=font(BOLD, size), fill=color, anchor="ls")
    y += 92

# bottom yellow pill
f_bot = font(BOLD, 44)
label = "每天一个可视化概念"
w2 = text_w(d, label, f_bot) + 88
x0 = (W - w2) / 2
d.rounded_rectangle([x0, 930, x0 + w2, 930 + 84], radius=42, fill=YELLOW)
d.text((W / 2, 930 + 42), label, font=f_bot, fill="#11141F", anchor="mm")

out = os.path.join(OUT_DIR, "perplexity13-cover-1920x1080.png")
im.save(out)
print("saved", out)
