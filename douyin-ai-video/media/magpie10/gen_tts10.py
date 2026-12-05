import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

# Star count re-checked 2026-12-04: 45,607 stars (GitHub API) -> rounds to 4.6 wan.
# S07 updated from plan's "免费开源，四万五千星" to "免费开源，四万六千星".
SEGMENTS = [
    ("seg01", "一个网关，套餐随便用"),
    ("seg02", "这就是 Magpie 干的活"),
    ("seg03", "先看一眼，它长这样"),
    ("seg04", "官网截图，不是画的"),
    ("seg05", "一个软件，管所有模型"),
    ("seg06", "先看全景，Magpie 是啥"),
    ("seg07", "免费开源，四万六千星"),
    ("seg08", "软件本身，零元免费"),
    ("seg09", "开源 MIT，随便看代码"),
    ("seg10", "九月上线，一个月涨一万七"),
    ("seg11", "还在涨，每天都在发版"),
    ("seg12", "套餐池化，各家放一处"),
    ("seg13", "Claude、ChatGPT 都能接"),
    ("seg14", "Kimi、DeepSeek 也能进"),
    ("seg15", "接一次，哪个 agent 都能用"),
    ("seg16", "额度用完，自动切下一个"),
    ("seg17", "不用手动换，不用停下来"),
    ("seg18", "换账号换模型，接着跑"),
    ("seg19", "谁都能跑，不挑 agent"),
    ("seg20", "Claude Code，Codex 都行"),
    ("seg21", "Gemini，OpenCode 都能进"),
    ("seg22", "十几个 agent，一个网关"),
    ("seg23", "本地跑，不经过别人手"),
    ("seg24", "地址就在自己电脑上"),
    ("seg25", "三种协议，agent 都认"),
    ("seg26", "一键装，装完就能接"),
    ("seg27", "Mac、Windows 都有"),
    ("seg28", "装完打开，把 Key 接进去"),
    ("seg29", "拿 ChatGPT 的额度跑 Claude"),
    ("seg30", "都讲完了，汇总一下"),
    ("seg31", "免费开源，不用换模型"),
    ("seg32", "换个管法，套餐随便用"),
    ("seg33", "各家订阅的钱照付"),
    ("seg34", "免费开源，自己试试"),
    ("seg35", "下期见，继续上车"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/magpie10/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
