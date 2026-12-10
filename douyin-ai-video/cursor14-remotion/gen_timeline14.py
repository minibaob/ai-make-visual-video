"""Build src/timeline.ts for the Cursor 14 vertical short video from measured
TTS durations. Short-format gaps: LEAD 8f / GAP 8f / TRAIL 12f, +0.1s
breathing room per line (the +3 frames). Target total 20-30s."""
import json
import math
import os
import subprocess

FPS = 30
GAP = 8
LEAD = 8
TRAIL = 12
HOME = os.path.expanduser("~")
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/cursor14/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/cursor14-remotion/src/timeline.ts")

LINES = [
    ("seg01", "Cursor 改名了", "result"),
    ("seg02", "现在叫 Grok Build", "result"),
    ("seg03", "二十美元变八美元", "result"),
    ("seg04", "免费版，零元就能用", "price"),
    ("seg05", "Plus 八美元，每月", "price"),
    ("seg06", "老用户，原价能保留", "price"),
    ("seg07", "免费版，用自家模型", "note"),
    ("seg08", "Claude 要另外花钱", "note"),
    ("seg09", "先下免费版，试试看", "ending"),
    ("seg10", "下期见，继续上车", "ending"),
]

SCENE_ORDER = ["result", "price", "note", "ending"]
SCENE_TITLES = {
    "result": "改名",
    "price": "价格",
    "note": "注意",
    "ending": "收尾",
}


def probe_dur(path):
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", path,
    ]).decode().strip()
    return float(out)


def ts_str(v):
    return json.dumps(v, ensure_ascii=False, indent=2)


def main():
    durs = {}
    for seg, _text, _scene in LINES:
        p = os.path.join(TTS_DIR, f"{seg}.mp3")
        if not os.path.exists(p):
            raise SystemExit(f"missing TTS file: {p}")
        durs[seg] = probe_dur(p)
    total_voice = sum(durs.values())
    print(f"voice total: {total_voice:.1f}s over {len(LINES)} lines")

    lines_out = []
    scenes_out = []
    frame = 0
    by_scene = {s: [] for s in SCENE_ORDER}
    for seg, text, scene in LINES:
        by_scene[scene].append((seg, text))
    for si, scene in enumerate(SCENE_ORDER):
        s_start = frame
        frame += LEAD
        for li, (seg, text) in enumerate(by_scene[scene]):
            dur_f = int(math.ceil(durs[seg] * FPS)) + 3
            lines_out.append({
                "id": seg, "text": text, "scene": scene,
                "start": frame, "end": frame + dur_f,
            })
            frame += dur_f
            if li < len(by_scene[scene]) - 1:
                frame += GAP
        frame += TRAIL
        s_end = frame
        sc = {"id": scene, "kind": scene, "title": SCENE_TITLES[scene],
              "num": si + 1, "start": s_start, "end": s_end}
        scenes_out.append(sc)
    total_frames = frame
    print(f"total: {total_frames} frames = {total_frames / FPS:.1f}s")

    with open(OUT, "w", encoding="utf-8") as f:
        f.write("export const FPS = 30;\n\n")
        f.write(f"export const TOTAL_FRAMES = {total_frames};\n\n")
        f.write(f"export const LINES = {ts_str(lines_out)};\n\n")
        f.write(f"export const SCENES = {ts_str(scenes_out)};\n")
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
