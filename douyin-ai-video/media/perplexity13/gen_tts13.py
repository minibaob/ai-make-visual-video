import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

# Perplexity 13, voiceover lines (31 lines, each <=18 chars).
# Facts verified 2026-12-07 against Perplexity's official help center:
# web/iOS council = exactly 3 models, Max/Enterprise Max only, $200/mo.
SEGMENTS = [
    ("seg01", "一个问题，三个答案"),
    ("seg02", "合成一个给你看"),
    ("seg03", "先看一眼，它长这样"),
    ("seg04", "官方截图，不是画的"),
    ("seg05", "三个模型同时答"),
    ("seg06", "先看全景，它是啥"),
    ("seg07", "Perplexity 新功能"),
    ("seg08", "Max 两百美金才有"),
    ("seg09", "打开首页，点搜索"),
    ("seg10", "选 Model Council"),
    ("seg11", "打出问题，按回车"),
    ("seg12", "三个模型，各一家"),
    ("seg13", "不喜欢，随时换"),
    ("seg14", "深度思考，也能调"),
    ("seg15", "三份答案，放一起"),
    ("seg16", "合成模型，来汇总"),
    ("seg17", "一致分歧，都标出"),
    ("seg18", "免费版，零元就能用"),
    ("seg19", "每天三次 Pro 搜索"),
    ("seg20", "但它没有 Council"),
    ("seg21", "Pro 二十，能选模型"),
    ("seg22", "深度研究，也有了"),
    ("seg23", "Max 两百，才有它"),
    ("seg24", "两百美金，值不值"),
    ("seg25", "天天查资料，再考虑"),
    ("seg26", "偶尔问问，免费够"),
    ("seg27", "都讲完了，汇总一下"),
    ("seg28", "三个模型，一个答案"),
    ("seg29", "免费先试，再决定"),
    ("seg30", "免费版，先试试"),
    ("seg31", "下期见，继续上车"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/perplexity13/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
