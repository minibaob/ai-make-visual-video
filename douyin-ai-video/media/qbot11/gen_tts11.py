import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

# QBot 11, voiceover lines from plan-11-qbot.md (31 lines, each <=18 chars).
SEGMENTS = [
    ("seg01", "一句话，团队自己开工"),
    ("seg02", "这就是 QBot 干的活"),
    ("seg03", "先看一眼，它长这样"),
    ("seg04", "官网截图，不是画的"),
    ("seg05", "一个人，指挥一支团队"),
    ("seg06", "先看全景，QBot 是啥"),
    ("seg07", "十二月二号，正式发布"),
    ("seg08", "国际版中国版，都有"),
    ("seg09", "云上干活，不用你盯"),
    ("seg10", "电脑关了，它还继续"),
    ("seg11", "半夜也在，替你推进"),
    ("seg12", "每个 Bot，都有分工"),
    ("seg13", "查资料的，查资料"),
    ("seg14", "写文档的，写文档"),
    ("seg15", "干完交接，不用你传话"),
    ("seg16", "本地电脑，也能派活"),
    ("seg17", "手机接着聊，进度同步"),
    ("seg18", "授权才行，不乱动你的"),
    ("seg19", "每天早上，它自己查"),
    ("seg20", "定时跟进，不用你催"),
    ("seg21", "订阅用户，领一千积分"),
    ("seg22", "十二月十七号，截止"),
    ("seg23", "先到先得，领完再说"),
    ("seg24", "同场还有，Forge 模式"),
    ("seg25", "交付率，三六变六五"),
    ("seg26", "对话轮数，少了一半"),
    ("seg27", "丁宇说，范式在变"),
    ("seg28", "从等指令，到主动干"),
    ("seg29", "一个人，指挥一支团队"),
    ("seg30", "免费领积分，自己试试"),
    ("seg31", "下期见，继续上车"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/qbot11/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
