"""Build src/timeline.ts for the Perplexity 13 video from measured TTS durations.

Same layout logic as gen_timeline11.py: LEAD 12f / GAP 12f / TRAIL 18f,
+0.1s breathing room per line. Trust scene (no voiceover) is a fixed
150 frames (5s) inserted after the result scene.
"""
import json
import math
import os
import subprocess

FPS = 30
GAP = 12
LEAD = 12
TRAIL = 18
TRUST_FRAMES = 150
HOME = os.path.expanduser("~")
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/perplexity13/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/perplexity13-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一个问题，三个答案", "result"),
    ("seg02", "合成一个给你看", "result"),
    ("seg03", "先看一眼，它长这样", "result"),
    ("seg04", "官方截图，不是画的", "result"),
    ("seg05", "三个模型同时答", "result"),
    ("seg06", "先看全景，它是啥", "overview"),
    ("seg07", "Perplexity 新功能", "overview"),
    ("seg08", "Max 两百美金才有", "overview"),
    ("seg09", "打开首页，点搜索", "howto"),
    ("seg10", "选 Model Council", "howto"),
    ("seg11", "打出问题，按回车", "howto"),
    ("seg12", "三个模型，各一家", "models"),
    ("seg13", "不喜欢，随时换", "models"),
    ("seg14", "深度思考，也能调", "models"),
    ("seg15", "三份答案，放一起", "synthesis"),
    ("seg16", "合成模型，来汇总", "synthesis"),
    ("seg17", "一致分歧，都标出", "synthesis"),
    ("seg18", "免费版，零元就能用", "free"),
    ("seg19", "每天三次 Pro 搜索", "free"),
    ("seg20", "但它没有 Council", "free"),
    ("seg21", "Pro 二十，能选模型", "plans"),
    ("seg22", "深度研究，也有了", "plans"),
    ("seg23", "Max 两百，才有它", "plans"),
    ("seg24", "两百美金，值不值", "worth"),
    ("seg25", "天天查资料，再考虑", "worth"),
    ("seg26", "偶尔问问，免费够", "worth"),
    ("seg27", "都讲完了，汇总一下", "summary"),
    ("seg28", "三个模型，一个答案", "summary"),
    ("seg29", "免费先试，再决定", "summary"),
    ("seg30", "免费版，先试试", "ending"),
    ("seg31", "下期见，继续上车", "ending"),
]

SCENE_ORDER = ["result", "trust", "overview", "howto", "models", "synthesis",
               "free", "plans", "worth", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "trust": "立信",
    "overview": "总览",
    "howto": "怎么用",
    "models": "三个模型",
    "synthesis": "合成答案",
    "free": "免费版",
    "plans": "档位",
    "worth": "值不值",
    "summary": "汇总",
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
        if scene == "trust":
            frame += TRUST_FRAMES
            s_end = frame
            scenes_out.append({"id": scene, "kind": scene, "title": SCENE_TITLES[scene],
                               "num": si + 1, "start": s_start, "end": s_end})
            continue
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
