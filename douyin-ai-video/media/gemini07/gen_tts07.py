import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

SEGMENTS = [
    ("seg01", "一句话，活就干完了"),
    ("seg02", "这就是 Gemini 的结果"),
    ("seg03", "评论区有我的 ai 仓库共享群"),
    ("seg04", "视频里的资源都在里面"),
    ("seg05", "六个渠道，一次讲清楚"),
    ("seg06", "先看全景，六个渠道"),
    ("seg07", "免费零元，最高两百"),
    ("seg08", "先说免费档，零元就能上"),
    ("seg09", "网页 App 都能直接用"),
    ("seg10", "深度研究 Canvas 都有"),
    ("seg11", "免费档日常够用了"),
    ("seg12", "再说 Plus，四块九一月"),
    ("seg13", "额度翻倍，变成两倍"),
    ("seg14", "还多了四百 G 空间"),
    ("seg15", "重点来了，Pro 十九块九"),
    ("seg16", "Neon 模型，四倍额度"),
    ("seg17", "还送一千 Flow 点数"),
    ("seg18", "普通人，选它最值"),
    ("seg19", "用得狠的，看 Ultra"),
    ("seg20", "九十九美元起步"),
    ("seg21", "Carbon 模型，额度拉满"),
    ("seg22", "重度用户再考虑"),
    ("seg23", "写代码，走 Antigravity"),
    ("seg24", "个人免费，每周额度"),
    ("seg25", "终端 agy 直接开干"),
    ("seg26", "老 CLI 免费档已并入"),
    ("seg27", "自己搭工具，走 AI Studio"),
    ("seg28", "部分模型免费调用"),
    ("seg29", "顶级模型不免费"),
    ("seg30", "额度在后台按项目看"),
    ("seg31", "六个渠道，都讲完了"),
    ("seg32", "只想试试，免费档就行"),
    ("seg33", "天天要用，Pro 最值"),
    ("seg34", "大陆直连用不了"),
    ("seg35", "订阅还得走境外支付"),
    ("seg36", "资源都在 ai 仓库共享群"),
    ("seg37", "评论区见，进群拿资源"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/gemini07/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
