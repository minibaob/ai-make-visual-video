import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

SEGMENTS = [
    ("seg01", "一句话，五个 AI 同时开工"),
    ("seg02", "这就是 Orca 干的活"),
    ("seg03", "评论区有我的 ai 仓库共享群"),
    ("seg04", "视频里的资源都在里面"),
    ("seg05", "一个软件，管一群 agent"),
    ("seg06", "先看全景，Orca 是啥"),
    ("seg07", "免费开源，十五万星"),
    ("seg08", "软件本身，零元免费"),
    ("seg09", "开源 MIT，随便看代码"),
    ("seg10", "三月建仓，十五万星"),
    ("seg11", "每天发版，还在长"),
    ("seg12", "一个任务，开一个工作区"),
    ("seg13", "每个 agent，各干各的"),
    ("seg14", "改同一份代码，也不打架"),
    ("seg15", "隔离是真的 git 工作区"),
    ("seg16", "跑完并排看结果"),
    ("seg17", "挑最好的，合并进来"),
    ("seg18", "差的那个，直接扔掉"),
    ("seg19", "谁都能跑，不挑 agent"),
    ("seg20", "Claude Code，Codex 都行"),
    ("seg21", "Cursor，Gemini 也能进"),
    ("seg22", "三十多个，任意 CLI 都行"),
    ("seg23", "还能派活，不用守着"),
    ("seg24", "群里喊一声去修 bug"),
    ("seg25", "回来就是测过的 PR"),
    ("seg26", "远程也能跑，不用守电脑"),
    ("seg27", "合上电脑，照样干活"),
    ("seg28", "手机 App，随时看进度"),
    ("seg29", "出门在外，照样盯着"),
    ("seg30", "都讲完了，汇总一下"),
    ("seg31", "免费开源，不用换模型"),
    ("seg32", "换个管法，五个一起上"),
    ("seg33", "各家订阅的钱照付"),
    ("seg34", "资源都在 ai 仓库共享群"),
    ("seg35", "评论区见，进群拿资源"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/orca08/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
