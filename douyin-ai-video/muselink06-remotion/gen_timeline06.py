"""Build src/timeline.ts for the MuseLink 06 video from measured TTS durations.

Same layout logic as codex-long gen_timeline.py: LEAD 12f / GAP 12f /
TRAIL 18f, +0.1s breathing room per line.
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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/muselink06/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/muselink06-remotion/src/timeline.ts")

LINES = [
    ("seg01", "评论区有我的 ai 仓库共享群", "hook"),
    ("seg02", "视频里的资源都在里面", "hook"),
    ("seg03", "别再复制粘贴代码了", "hook"),
    ("seg04", "Muse 接进本地就能自己干", "hook"),
    ("seg05", "开源连接器叫 MuseLink", "intro"),
    ("seg06", "免费开源，随装随用", "intro"),
    ("seg07", "把 Muse 接进本地工作区", "intro"),
    ("seg08", "网页聊天变成本地执行", "intro"),
    ("seg09", "出差在外客户要报价单", "quote"),
    ("seg10", "手机上一句话就搞定", "quote"),
    ("seg11", "演示里一分钟就找到了", "quote"),
    ("seg12", "演示里还直接发给客户", "quote"),
    ("seg13", "老板让明天开会用 PPT", "ppt"),
    ("seg14", "一句话交给主力电脑", "ppt"),
    ("seg15", "读项目写大纲出设计", "ppt"),
    ("seg16", "八页 PPT 自己生成好了", "ppt"),
    ("seg17", "三个方向选了深色终端", "ppt"),
    ("seg18", "成品已经存到了桌面", "ppt"),
    ("seg19", "装法也不复杂", "deploy"),
    ("seg20", "去仓库拿安装包就行", "deploy"),
    ("seg21", "提示词和工具都在里面", "deploy"),
    ("seg22", "先说一句安全边界", "deploy"),
    ("seg23", "只给指定文件夹，别全盘", "deploy"),
    ("seg24", "公网暴露有风险，想好再开", "deploy"),
    ("seg25", "资源都在 ai 仓库共享群", "ending"),
    ("seg26", "评论区见，进群拿资源", "ending"),
]

SCENE_ORDER = ["hook", "intro", "quote", "ppt", "deploy", "ending"]
SCENE_TITLES = {
    "hook": "开场",
    "intro": "MuseLink 介绍",
    "quote": "场景 1 · 报价单",
    "ppt": "场景 2 · 做 PPT",
    "deploy": "部署 + 安全",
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
