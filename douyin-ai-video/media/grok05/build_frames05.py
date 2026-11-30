#!/usr/bin/env python3
"""Build Douyin AI video 05: Grok 上车全渠道合集 (20s, 1080x1920).

Format: cream #F6EEDC background, white cards, red-seal verdicts (-5 deg),
burned-in subtitles (white, black outline, 48px). Evidence windows are
same-day real screenshots of the official pages:
- grok.com/plans (Black Friday banner + countdown 02d 00h 17m 51s,
  Plus US$8/月, Premium US$30/2个月 then US$30/月) -> S1/S2
- x.ai/pricing (four-tier table Free $0 / Plus $8 / Premium $30 /
  Super $100, Grok Bot row) -> S3/S4/S5 crops

Segments (20.0s total): S1 0-3, S2 3-6, S3 6-9, S4 9-13, S5 13-16, S6 16-20.
TTS: media/grok05/tts/seg1-6.mp3 (zh-CN-XiaoxiaoNeural, +10%).
BGM: bgm-mixkit.mp3 (Mixkit "Smile"), volume 0.5, baked in; BGM looped at
input level with -stream_loop (never inside the filter graph).
"""
import os

from PIL import Image, ImageDraw, ImageFont

HOME = os.path.expanduser("~")
BASE = os.path.join(HOME, "workspace/douyin-ai-video/media/grok05")
SHOTS = os.path.join(BASE, "shots")
TTS = os.path.join(BASE, "tts")
FRAMES = os.path.join(BASE, "frames")
os.makedirs(FRAMES, exist_ok=True)

W, H = 1080, 1920
CREAM = (246, 238, 220)
WHITE = (255, 255, 255)
INK = (31, 27, 22)
GREY = (138, 127, 106)
RED = (229, 72, 77)
YELLOW = (255, 217, 61)
CARD_EDGE = (227, 217, 194)

BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
REG = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"

# grok-plans (1275x1650): banner title + countdown, fractions
BANNER_CROP = (0.05, 0.09, 0.95, 0.27)
# xai-pricing (2560x2800): tier columns, absolute px
PLUS_CROP = (676, 1050, 1255, 1950)    # Plus $8 card
FREE_CROP = (48, 1050, 627, 2050)      # Free $0 card
BOT_CROP = (1304, 1700, 1883, 2150)    # Premium Grok Bot rows


def font(path, size):
    return ImageFont.truetype(path, size, index=0)


def text_w(d, s, f):
    return d.textlength(s, font=f)


def centered_segments(d, segments, y_baseline, x_center=W // 2):
    """segments: [(text, font, color, highlight_bool)]"""
    total = sum(text_w(d, s, f) for s, f, _, _ in segments)
    x = x_center - total / 2
    for s, f, c, hl in segments:
        if hl:
            w = text_w(d, s, f)
            d.rounded_rectangle([x - 8, y_baseline - f.size - 6,
                                 x + w + 8, y_baseline + 14],
                                radius=12, fill=YELLOW)
        d.text((x, y_baseline), s, font=f, fill=c, anchor="ls")
        x += text_w(d, s, f)


def stamp(text, size):
    """Red stamp-style verdict, transparent bg, red outline, rotated -5 deg."""
    f = font(BOLD, size)
    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    tw = int(td.textlength(text, font=f))
    w, h = tw + 72, size + 72
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([4, 4, w - 4, h - 4], radius=20,
                        outline=RED + (255,), width=6)
    d.text((w // 2, h // 2), text, font=f, fill=RED + (255,), anchor="mm")
    return im.rotate(-5, expand=True, resample=Image.BICUBIC)


def paste_centered(base, im, cx, cy):
    base.paste(im, (int(cx - im.width / 2), int(cy - im.height / 2)), im)


def fit_image(path, max_w, max_h):
    im = Image.open(path).convert("RGB")
    s = min(max_w / im.width, max_h / im.height)
    return im.resize((int(im.width * s), int(im.height * s)),
                     Image.LANCZOS)


def crop_save(src, box, out_name):
    im = Image.open(src).convert("RGB")
    if all(isinstance(v, float) for v in box):
        l, t, r, b = box
        box = (int(l * im.width), int(t * im.height),
               int(r * im.width), int(b * im.height))
    im.crop(box).save(os.path.join(SHOTS, out_name))
    return os.path.join(SHOTS, out_name)


def subtitle(d, text, y=1560):
    f = font(BOLD, 48)
    d.text((W // 2, y), text, font=f, fill=(255, 255, 255),
           stroke_width=2, stroke_fill=(0, 0, 0), anchor="ma")


def source_line(d, text, y=1700):
    d.text((W // 2, y), text, font=font(REG, 30), fill=GREY, anchor="ma")


def new_frame():
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im, "RGBA")
    d.rounded_rectangle([70, 400, 1010, 1460], radius=32, fill=WHITE,
                        outline=CARD_EDGE, width=2)
    return im, d


def card_image(im, d, path, max_w=860, max_h=960, cy=930):
    pic = fit_image(path, max_w, max_h)
    x0 = (W - pic.width) // 2
    y0 = int(cy - pic.height / 2)
    d.rectangle([x0 - 3, y0 - 3, x0 + pic.width + 3, y0 + pic.height + 3],
                outline=(221, 210, 188), width=2)
    im.paste(pic, (x0, y0))
    return y0 + pic.height


PLANS = os.path.join(SHOTS, "grok-plans-20261130.png")
PRICING = os.path.join(SHOTS, "xai-pricing-20261130.png")

# ---------------- S1: 三十块买俩月，真的吗 ----------------
im, d = new_frame()
d.text((W // 2, 130), "三十块买俩月？", font=font(BOLD, 140), fill=RED,
       anchor="ma")
card_image(im, d, PLANS, cy=930)
subtitle(d, "三十块买俩月，真的吗")
source_line(d, "来源：grok.com/plans · 2026-11-30")
im.save(os.path.join(FRAMES, "frame1.png"))

# ---------------- S2: Premium 黑五，买一送一 ----------------
im, d = new_frame()
centered_segments(d, [("买一送一", font(BOLD, 130), RED, False)], 300)
banner_path = crop_save(PLANS, BANNER_CROP, "ev-s2-banner.png")
card_image(im, d, banner_path, cy=780)
d.text((W // 2, 1030), "Premium US$30 / 2 个月",
       font=font(BOLD, 56), fill=INK, anchor="ma")
d.text((W // 2, 1120), "然后每月 US$30",
       font=font(BOLD, 48), fill=GREY, anchor="ma")
subtitle(d, "Premium 黑五，买一送一")
source_line(d, "来源：grok.com/plans · 2026-11-30")
im.save(os.path.join(FRAMES, "frame2.png"))

# ---------------- S3: Plus 八块，最便宜 ----------------
im, d = new_frame()
centered_segments(d, [("Plus ", font(BOLD, 120), INK, False),
                      ("$8", font(BOLD, 120), INK, True)], 300)
plus_path = crop_save(PRICING, PLUS_CROP, "ev-s3-plus.png")
card_image(im, d, plus_path, cy=930)
paste_centered(im, stamp("最便宜", 64), 900, 500)
subtitle(d, "Plus 八块，最便宜")
source_line(d, "来源：x.ai/pricing · 2026-11-30")
im.save(os.path.join(FRAMES, "frame3.png"))

# ---------------- S4: 免费档能聊，生图别指望 ----------------
im, d = new_frame()
centered_segments(d, [("免费", font(BOLD, 130), INK, False),
                      ("能聊", font(BOLD, 130), RED, False)], 300)
free_path = crop_save(PRICING, FREE_CROP, "ev-s4-free.png")
card_image(im, d, free_path, max_h=880, cy=900)
d.text((W // 2, 1400), "Imagine 标 Limited，实测不稳",
       font=font(BOLD, 44), fill=RED, anchor="ma")
subtitle(d, "免费档能聊，生图别指望")
source_line(d, "来源：x.ai/pricing · 2026-11-30")
im.save(os.path.join(FRAMES, "frame4.png"))

# ---------------- S5: 想用 Grok Bot，得 Premium ----------------
im, d = new_frame()
paste_centered(im, stamp("Premium 才有", 110), W // 2, 235)
bot_path = crop_save(PRICING, BOT_CROP, "ev-s5-bot.png")
card_image(im, d, bot_path, cy=880)
d.text((W // 2, 1300), "Grok Bot 只有 Premium $30 起才有",
       font=font(BOLD, 44), fill=INK, anchor="ma")
d.text((W // 2, 1390), "Plus $8 不含",
       font=font(BOLD, 44), fill=RED, anchor="ma")
subtitle(d, "想用 Grok Bot，得 Premium")
source_line(d, "来源：x.ai/pricing · 2026-11-30")
im.save(os.path.join(FRAMES, "frame5.png"))

# ---------------- S6: 只剩两天，三十块俩月 ----------------
im, d = new_frame()
d.text((W // 2, 120), "只剩两天", font=font(BOLD, 130), fill=RED,
       anchor="ma")
rows = [
    ("免费", "$0", "能聊", INK),
    ("Plus", "$8/月", "最便宜", INK),
    ("Premium", "$30/月", "买一送一", RED),
    ("Super", "$100/月", "重度", INK),
]
d.text((110, 480), "档位", font=font(BOLD, 40), fill=GREY, anchor="ls")
d.text((560, 480), "价格", font=font(BOLD, 40), fill=GREY, anchor="ls")
d.text((970, 480), "结论", font=font(BOLD, 40), fill=GREY, anchor="rs")
d.line([110, 500, 970, 500], fill=CARD_EDGE, width=3)
y = 580
for label, price, verdict, vc in rows:
    d.text((110, y), label, font=font(BOLD, 46), fill=INK, anchor="ls")
    d.text((560, y), price, font=font(BOLD, 46), fill=INK, anchor="ls")
    d.text((970, y), verdict, font=font(BOLD, 46), fill=vc, anchor="rs")
    y += 140
    if label != rows[-1][0]:
        d.line([110, y - 28, 970, y - 28], fill=(238, 232, 214), width=2)
d.text((W // 2, 1180), "黑五 12 月 2 日 16:00 截止",
       font=font(BOLD, 48), fill=RED, anchor="ma")
subtitle(d, "只剩两天，三十块俩月")
source_line(d, "数据：grok.com / x.ai 官网，2026-11-30")
im.save(os.path.join(FRAMES, "frame6.png"))

print("frames done:", [f"frame{i}.png" for i in range(1, 7)])
