#!/usr/bin/env python3
"""Verify the Cursor 14 video: ffprobe specs + ASR of the voiceover
+ frame extraction across all scenes for visual review."""
import json
import os
import subprocess
import sys

import numpy as np

HOME = os.path.expanduser("~")
OUT_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/cursor14")
MIXED = os.path.join(OUT_DIR, "cursor14-1080x1920.mp4")
SILENT = os.path.join(OUT_DIR, "cursor14-1080x1920-silent.mp4")
OUT = os.path.join(OUT_DIR, "check")
os.makedirs(OUT, exist_ok=True)

for p in (SILENT, MIXED):
    print("=" * 60)
    print(p)
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "stream=codec_type,codec_name,width,height,r_frame_rate",
                        "-show_entries", "format=duration,size",
                        "-of", "default=noprint_wrappers=1", p],
                       capture_output=True, text=True)
    print(r.stdout)

print("=" * 60)
print("ASR on mixed audio ...")
sys.path.insert(0, os.path.expanduser("~/workspace/venvs/asr/lib/python3.12/site-packages"))
from faster_whisper import WhisperModel
raw = subprocess.check_output([
    "ffmpeg", "-v", "error", "-i", MIXED,
    "-f", "s16le", "-ac", "1", "-ar", "16000", "-",
])
pcm = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
model = WhisperModel("tiny", device="cpu", compute_type="int8")
segments, _info = model.transcribe(pcm, language="zh", beam_size=1)
for s in segments:
    print(f"[{s.start:6.1f}-{s.end:6.1f}] {s.text.strip()}")

tl = open(os.path.join(HOME, "workspace/douyin-ai-video/cursor14-remotion/src/timeline.ts"),
          encoding="utf-8").read()
scenes = json.loads(tl.split("export const SCENES = ")[1].split(";\n")[0])
for s in scenes:
    mid = (s["start"] + s["end"]) // 2
    t = mid / 30.0
    out = os.path.join(OUT, f"{s['id']}-{mid}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t),
                    "-i", MIXED, "-frames:v", "1", out], check=True)
    print(f"frame {s['id']} @ {t:.1f}s -> {out}")
# frame 0: result画面 check
out0 = os.path.join(OUT, "frame0.png")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "0",
                "-i", MIXED, "-frames:v", "1", out0], check=True)
print(f"frame0 -> {out0}")
print("verify done")
