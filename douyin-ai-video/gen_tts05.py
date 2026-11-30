#!/usr/bin/env python3
"""Generate the 6 voiceover lines for Douyin AI video 05 (Grok, 20s).

Lines verbatim from plan-05-grok-20s.md. Voice zh-CN-XiaoxiaoNeural, rate +10%.
Run with ~/workspace/venvs/asr/bin/python.
"""
import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

SEGMENTS = [
    "三十块买俩月，真的吗",
    "Premium 黑五，买一送一",
    "Plus 八块，最便宜",
    "免费档能聊，生图别指望",
    "想用 Grok Bot，得 Premium",
    "只剩两天，三十块俩月",
]

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/grok05/tts")
os.makedirs(OUT, exist_ok=True)

for i, text in enumerate(SEGMENTS, 1):
    path = os.path.join(OUT, f"seg{i}.mp3")
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"seg{i} OK: {len(text)} chars, {n} bytes -> {path}", flush=True)
