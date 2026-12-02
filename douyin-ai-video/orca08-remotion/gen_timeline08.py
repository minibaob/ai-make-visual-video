"""Build src/timeline.ts for the Orca 08 video from measured TTS durations.

Same layout logic as gen_timeline07.py: LEAD 12f / GAP 12f / TRAIL 18f,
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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/orca08/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/orca08-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一句话，五个 AI 同时开工", "result"),
    ("seg02", "这就是 Orca 干的活", "result"),
    ("seg03", "评论区有我的 ai 仓库共享群", "result"),
    ("seg04", "视频里的资源都在里面", "result"),
    ("seg05", "一个软件，管一群 agent", "result"),
    ("seg06", "先看全景，Orca 是啥", "overview"),
    ("seg07", "免费开源，十五万星", "overview"),
    ("seg08", "软件本身，零元免费", "free"),
    ("seg09", "开源 MIT，随便看代码", "free"),
    ("seg10", "三月建仓，十五万星", "free"),
    ("seg11", "每天发版，还在长", "free"),
    ("seg12", "一个任务，开一个工作区", "isolate"),
    ("seg13", "每个 agent，各干各的", "isolate"),
    ("seg14", "改同一份代码，也不打架", "isolate"),
    ("seg15", "隔离是真的 git 工作区", "isolate"),
    ("seg16", "跑完并排看结果", "compare"),
    ("seg17", "挑最好的，合并进来", "compare"),
    ("seg18", "差的那个，直接扔掉", "compare"),
    ("seg19", "谁都能跑，不挑 agent", "agents"),
    ("seg20", "Claude Code，Codex 都行", "agents"),
    ("seg21", "Cursor，Gemini 也能进", "agents"),
    ("seg22", "三十多个，任意 CLI 都行", "agents"),
    ("seg23", "还能派活，不用守着", "bots"),
    ("seg24", "群里喊一声去修 bug", "bots"),
    ("seg25", "回来就是测过的 PR", "bots"),
    ("seg26", "远程也能跑，不用守电脑", "remote"),
    ("seg27", "合上电脑，照样干活", "remote"),
    ("seg28", "手机 App，随时看进度", "remote"),
    ("seg29", "出门在外，照样盯着", "remote"),
    ("seg30", "都讲完了，汇总一下", "summary"),
    ("seg31", "免费开源，不用换模型", "summary"),
    ("seg32", "换个管法，五个一起上", "summary"),
    ("seg33", "各家订阅的钱照付", "summary"),
    ("seg34", "资源都在 ai 仓库共享群", "ending"),
    ("seg35", "评论区见，进群拿资源", "ending"),
]

SCENE_ORDER = ["result", "overview", "free", "isolate", "compare",
               "agents", "bots", "remote", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "overview": "总览",
    "free": "免费",
    "isolate": "隔离",
    "compare": "对比合并",
    "agents": "支持的 agent",
    "bots": "派活",
    "remote": "远程跑",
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
