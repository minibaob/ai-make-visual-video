"""Build src/timeline.ts for the Gemini 07 video from measured TTS durations.

Same layout logic as gen_timeline06.py: LEAD 12f / GAP 12f / TRAIL 18f,
+0.1s breathing room per line.
"""
import json
import math
import os
import subprocess

FPS = 30
GAP = 12
LEAD = 12
TRAIL = 18
HOME = os.path.expanduser("~")
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/gemini07/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/gemini07-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一句话，活就干完了", "result"),
    ("seg02", "这就是 Gemini 的结果", "result"),
    ("seg03", "评论区有我的 ai 仓库共享群", "result"),
    ("seg04", "视频里的资源都在里面", "result"),
    ("seg05", "六个渠道，一次讲清楚", "result"),
    ("seg06", "先看全景，六个渠道", "overview"),
    ("seg07", "免费零元，最高两百", "overview"),
    ("seg08", "先说免费档，零元就能上", "free"),
    ("seg09", "网页 App 都能直接用", "free"),
    ("seg10", "深度研究 Canvas 都有", "free"),
    ("seg11", "免费档日常够用了", "free"),
    ("seg12", "再说 Plus，四块九一月", "plus"),
    ("seg13", "额度翻倍，变成两倍", "plus"),
    ("seg14", "还多了四百 G 空间", "plus"),
    ("seg15", "重点来了，Pro 十九块九", "pro"),
    ("seg16", "Neon 模型，四倍额度", "pro"),
    ("seg17", "还送一千 Flow 点数", "pro"),
    ("seg18", "普通人，选它最值", "pro"),
    ("seg19", "用得狠的，看 Ultra", "ultra"),
    ("seg20", "九十九美元起步", "ultra"),
    ("seg21", "Carbon 模型，额度拉满", "ultra"),
    ("seg22", "重度用户再考虑", "ultra"),
    ("seg23", "写代码，走 Antigravity", "antigravity"),
    ("seg24", "个人免费，每周额度", "antigravity"),
    ("seg25", "终端 agy 直接开干", "antigravity"),
    ("seg26", "老 CLI 免费档已并入", "antigravity"),
    ("seg27", "自己搭工具，走 AI Studio", "aistudio"),
    ("seg28", "部分模型免费调用", "aistudio"),
    ("seg29", "顶级模型不免费", "aistudio"),
    ("seg30", "额度在后台按项目看", "aistudio"),
    ("seg31", "六个渠道，都讲完了", "summary"),
    ("seg32", "只想试试，免费档就行", "summary"),
    ("seg33", "天天要用，Pro 最值", "summary"),
    ("seg34", "大陆直连用不了", "summary"),
    ("seg35", "订阅还得走境外支付", "summary"),
    ("seg36", "资源都在 ai 仓库共享群", "ending"),
    ("seg37", "评论区见，进群拿资源", "ending"),
]

SCENE_ORDER = ["result", "overview", "free", "plus", "pro", "ultra",
               "antigravity", "aistudio", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "overview": "总览",
    "free": "免费档",
    "plus": "Plus",
    "pro": "Pro",
    "ultra": "Ultra",
    "antigravity": "Antigravity",
    "aistudio": "AI Studio",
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
