"""Build src/timeline.ts for the AutoClip 12 video from measured TTS durations.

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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/autoclip12/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/autoclip12-remotion/src/timeline.ts")

LINES = [
    ("seg01", "一句话，长视频变十条", "result"),
    ("seg02", "这就是它剪出来的", "result"),
    ("seg03", "先看一眼，它长这样", "result"),
    ("seg04", "官网截图，不是画的", "result"),
    ("seg05", "一条长视频，变十条", "result"),
    ("seg06", "先看全景，它是啥", "overview"),
    ("seg07", "免费开源，两万三千星", "overview"),
    ("seg08", "开源的 OpusClip 平替", "overview"),
    ("seg09", "贴个链接，就能开剪", "howto"),
    ("seg10", "本地文件，拖进来就行", "howto"),
    ("seg11", "直播回放，也能剪", "howto"),
    ("seg12", "先转写，全文它都听", "highlights"),
    ("seg13", "大模型，挑高光时刻", "highlights"),
    ("seg14", "排好名次，等你挑", "highlights"),
    ("seg15", "追着说话的人裁", "reframe"),
    ("seg16", "竖屏九比十六", "reframe"),
    ("seg17", "字幕烧进去，直接发", "reframe"),
    ("seg18", "抖音小红书都能发", "platforms"),
    ("seg19", "一次出十条，不用等", "platforms"),
    ("seg20", "换个平台，一键重出", "platforms"),
    ("seg21", "本地跑，不上传视频", "local"),
    ("seg22", "文字才上云，视频不出门", "local"),
    ("seg23", "桌面命令行，都能装", "local"),
    ("seg24", "一小时四十三分访谈", "cost"),
    ("seg25", "七分半钟，出十条", "cost"),
    ("seg26", "文本成本，九分钱", "cost"),
    ("seg27", "都讲完了，汇总一下", "summary"),
    ("seg28", "免费开源，不用订阅", "summary"),
    ("seg29", "一句话，长视频变十条", "summary"),
    ("seg30", "免费开源，自己试试", "ending"),
    ("seg31", "下期见，继续上车", "ending"),
]

SCENE_ORDER = ["result", "trust", "overview", "howto", "highlights", "reframe",
               "platforms", "local", "cost", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "trust": "立信",
    "overview": "总览",
    "howto": "怎么用",
    "highlights": "找亮点",
    "reframe": "竖屏",
    "platforms": "平台",
    "local": "本地跑",
    "cost": "成本",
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
