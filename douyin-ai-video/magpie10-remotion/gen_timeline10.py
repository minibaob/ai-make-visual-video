"""Build src/timeline.ts for the Magpie 10 video from measured TTS durations.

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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/magpie10/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/magpie10-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一个网关，套餐随便用", "result"),
    ("seg02", "这就是 Magpie 干的活", "result"),
    ("seg03", "先看一眼，它长这样", "result"),
    ("seg04", "官网截图，不是画的", "result"),
    ("seg05", "一个软件，管所有模型", "result"),
    ("seg06", "先看全景，Magpie 是啥", "overview"),
    ("seg07", "免费开源，四万六千星", "overview"),
    ("seg08", "软件本身，零元免费", "free"),
    ("seg09", "开源 MIT，随便看代码", "free"),
    ("seg10", "九月上线，一个月涨一万七", "free"),
    ("seg11", "还在涨，每天都在发版", "free"),
    ("seg12", "套餐池化，各家放一处", "pool"),
    ("seg13", "Claude、ChatGPT 都能接", "pool"),
    ("seg14", "Kimi、DeepSeek 也能进", "pool"),
    ("seg15", "接一次，哪个 agent 都能用", "pool"),
    ("seg16", "额度用完，自动切下一个", "switch"),
    ("seg17", "不用手动换，不用停下来", "switch"),
    ("seg18", "换账号换模型，接着跑", "switch"),
    ("seg19", "谁都能跑，不挑 agent", "agents"),
    ("seg20", "Claude Code，Codex 都行", "agents"),
    ("seg21", "Gemini，OpenCode 都能进", "agents"),
    ("seg22", "十几个 agent，一个网关", "agents"),
    ("seg23", "本地跑，不经过别人手", "gateway"),
    ("seg24", "地址就在自己电脑上", "gateway"),
    ("seg25", "三种协议，agent 都认", "gateway"),
    ("seg26", "一键装，装完就能接", "install"),
    ("seg27", "Mac、Windows 都有", "install"),
    ("seg28", "装完打开，把 Key 接进去", "install"),
    ("seg29", "拿 ChatGPT 的额度跑 Claude", "install"),
    ("seg30", "都讲完了，汇总一下", "summary"),
    ("seg31", "免费开源，不用换模型", "summary"),
    ("seg32", "换个管法，套餐随便用", "summary"),
    ("seg33", "各家订阅的钱照付", "summary"),
    ("seg34", "免费开源，自己试试", "ending"),
    ("seg35", "下期见，继续上车", "ending"),
]

SCENE_ORDER = ["result", "trust", "overview", "free", "pool", "switch",
               "agents", "gateway", "install", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "trust": "立信",
    "overview": "总览",
    "free": "免费",
    "pool": "池化",
    "switch": "自动切换",
    "agents": "支持的 agent",
    "gateway": "本地网关",
    "install": "安装",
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
