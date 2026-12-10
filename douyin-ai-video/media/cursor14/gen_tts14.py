import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

# Cursor 14, voiceover lines (10 lines, each <=18 chars).
# Facts verified 2026-12-10 against official Grok docs (docs.grok.com,
# updated 2026-12-08) + grok.com/pricing + grok.com/news rename post:
# rename 2026-11-30; new X Subscription Free $0 / Plus $8 / Premium $30 /
# Super $100 / Ultra $200; legacy Pro $20 continues (official docs +
# 3 independent sources citing official docs); included usage covers
# Grok models only, third-party models billed from first use.
SEGMENTS = [
    ("seg01", "Cursor 改名了"),
    ("seg02", "现在叫 Grok Build"),
    ("seg03", "二十美元变八美元"),
    ("seg04", "免费版，零元就能用"),
    ("seg05", "Plus 八美元，每月"),
    ("seg06", "老用户，原价能保留"),
    ("seg07", "免费版，用自家模型"),
    ("seg08", "Claude 要另外花钱"),
    ("seg09", "先下免费版，试试看"),
    ("seg10", "下期见，继续上车"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/cursor14/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
