"""Build src/timeline.ts for the Mining 09 video from measured TTS durations.

Same layout logic as gen_timeline08.py: LEAD 12f / GAP 12f / TRAIL 18f,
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
TTS_DIR = os.path.join(HOME, "workspace/douyin-ai-video/media/mining09/tts")
OUT = os.path.join(HOME, "workspace/douyin-ai-video/mining09-remotion/src/timeline.ts")

LINES = [
    ("seg01", "打开就是今天的采矿圈", "result"),
    ("seg02", "四条要点 一眼看完", "result"),
    ("seg03", "评论区有我的 ai 仓库共享群", "result"),
    ("seg04", "视频里的资源都在里面", "result"),
    ("seg05", "一个站 盯住整个行业", "result"),
    ("seg06", "先看全景 这个站有啥", "overview"),
    ("seg07", "五个页面 每天八点更新", "overview"),
    ("seg08", "今日要点 五到八条", "points"),
    ("seg09", "每条都有发生啥和观点", "points"),
    ("seg10", "还写对采矿意味着啥", "points"),
    ("seg11", "山西三大智能监测", "points"),
    ("seg12", "入井产量用电全监测", "points"),
    ("seg13", "筛选按日期和状态", "filter"),
    ("seg14", "想看哪天点哪天", "filter"),
    ("seg15", "绿的黄的都能筛", "filter"),
    ("seg16", "验证网状图 最有意思", "graph"),
    ("seg17", "绿的就是两个源证实", "graph"),
    ("seg18", "黄的是只有一个来源", "graph"),
    ("seg19", "红的是冲突或者打不开", "graph"),
    ("seg20", "一眼看出哪条能信", "graph"),
    ("seg21", "趋势研判 写了三条", "trends"),
    ("seg22", "技术成熟政策设备成本", "trends"),
    ("seg23", "每条都有依据和风险", "trends"),
    ("seg24", "不写未来一定会怎样", "trends"),
    ("seg25", "技术图谱 分了五个区", "tech"),
    ("seg26", "智能采掘无人运输在试点", "tech"),
    ("seg27", "智能洗选还在待核", "tech"),
    ("seg28", "资料来源 一共十六个", "sources"),
    ("seg29", "十五个能打开 一个打不开", "sources"),
    ("seg30", "打不开的也写出来", "sources"),
    ("seg31", "每天八点 自动更新", "summary"),
    ("seg32", "不用一个个站去翻", "summary"),
    ("seg33", "打开就能看 免费", "summary"),
    ("seg34", "链接在评论区群里", "summary"),
    ("seg35", "资源都在 ai 仓库共享群", "ending"),
    ("seg36", "评论区见 进群拿资源", "ending"),
]

SCENE_ORDER = ["result", "overview", "points", "filter", "graph",
               "trends", "tech", "sources", "summary", "ending"]
SCENE_TITLES = {
    "result": "结果先行",
    "overview": "总览",
    "points": "今日要点",
    "filter": "筛选",
    "graph": "验证网状图",
    "trends": "趋势研判",
    "tech": "技术图谱",
    "sources": "资料来源",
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
