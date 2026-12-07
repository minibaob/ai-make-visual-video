import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

# AutoClip 12, voiceover lines from plan-12-autoclip.md (31 lines, each <=18 chars).
SEGMENTS = [
    ("seg01", "一句话，长视频变十条"),
    ("seg02", "这就是它剪出来的"),
    ("seg03", "先看一眼，它长这样"),
    ("seg04", "官网截图，不是画的"),
    ("seg05", "一条长视频，变十条"),
    ("seg06", "先看全景，它是啥"),
    ("seg07", "免费开源，两万三千星"),
    ("seg08", "开源的 OpusClip 平替"),
    ("seg09", "贴个链接，就能开剪"),
    ("seg10", "本地文件，拖进来就行"),
    ("seg11", "直播回放，也能剪"),
    ("seg12", "先转写，全文它都听"),
    ("seg13", "大模型，挑高光时刻"),
    ("seg14", "排好名次，等你挑"),
    ("seg15", "追着说话的人裁"),
    ("seg16", "竖屏九比十六"),
    ("seg17", "字幕烧进去，直接发"),
    ("seg18", "抖音小红书都能发"),
    ("seg19", "一次出十条，不用等"),
    ("seg20", "换个平台，一键重出"),
    ("seg21", "本地跑，不上传视频"),
    ("seg22", "文字才上云，视频不出门"),
    ("seg23", "桌面命令行，都能装"),
    ("seg24", "一小时四十三分访谈"),
    ("seg25", "七分半钟，出十条"),
    ("seg26", "文本成本，九分钱"),
    ("seg27", "都讲完了，汇总一下"),
    ("seg28", "免费开源，不用订阅"),
    ("seg29", "一句话，长视频变十条"),
    ("seg30", "免费开源，自己试试"),
    ("seg31", "下期见，继续上车"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/autoclip12/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
