"""Build src/timeline.ts for the QBot 11 video from measured TTS durations.

Same layout logic as gen_timeline08.py: LEAD 12f / GAP 12f / TRAIL 18f,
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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/qbot11/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/qbot11-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一句话，团队自己开工", "result"),
    ("seg02", "这就是 QBot 干的活", "result"),
    ("seg03", "先看一眼，它长这样", "result"),
    ("seg04", "官网截图，不是画的", "result"),
    ("seg05", "一个人，指挥一支团队", "result"),
    ("seg06", "先看全景，QBot 是啥", "overview"),
    ("seg07", "十二月二号，正式发布", "overview"),
    ("seg08", "国际版中国版，都有", "overview"),
    ("seg09", "云上干活，不用你盯", "allday"),
    ("seg10", "电脑关了，它还继续", "allday"),
    ("seg11", "半夜也在，替你推进", "allday"),
    ("seg12", "每个 Bot，都有分工", "roles"),
    ("seg13", "查资料的，查资料", "roles"),
    ("seg14", "写文档的，写文档", "roles"),
    ("seg15", "干完交接，不用你传话", "roles"),
    ("seg16", "本地电脑，也能派活", "local"),
    ("seg17", "手机接着聊，进度同步", "local"),
    ("seg18", "授权才行，不乱动你的", "local"),
    ("seg19", "每天早上，它自己查", "schedule"),
    ("seg20", "定时跟进，不用你催", "schedule"),
    ("seg21", "订阅用户，领一千积分", "credits"),
    ("seg22", "十二月十七号，截止", "credits"),
    ("seg23", "先到先得，领完再说", "credits"),
    ("seg24", "同场还有，Forge 模式", "forge"),
    ("seg25", "交付率，三六变六五", "forge"),
    ("seg26", "对话轮数，少了一半", "forge"),
    ("seg27", "丁宇说，范式在变", "dingyu"),
    ("seg28", "从等指令，到主动干", "dingyu"),
    ("seg29", "一个人，指挥一支团队", "dingyu"),
    ("seg30", "免费领积分，自己试试", "ending"),
    ("seg31", "下期见，继续上车", "ending"),
]

SCENE_ORDER = ["result", "trust", "overview", "allday", "roles", "local",
               "schedule", "credits", "forge", "dingyu", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "trust": "立信",
    "overview": "总览",
    "allday": "7×24",
    "roles": "分工",
    "local": "本地+手机",
    "schedule": "定时",
    "credits": "免费积分",
    "forge": "Forge",
    "dingyu": "丁宇",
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
