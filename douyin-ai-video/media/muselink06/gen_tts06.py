import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

SEGMENTS = [
    ("seg01", "评论区有我的 ai 仓库共享群"),
    ("seg02", "视频里的资源都在里面"),
    ("seg03", "别再复制粘贴代码了"),
    ("seg04", "Muse 接进本地就能自己干"),
    ("seg05", "开源连接器叫 MuseLink"),
    ("seg06", "免费开源，随装随用"),
    ("seg07", "把 Muse 接进本地工作区"),
    ("seg08", "网页聊天变成本地执行"),
    ("seg09", "出差在外客户要报价单"),
    ("seg10", "手机上一句话就搞定"),
    ("seg11", "演示里一分钟就找到了"),
    ("seg12", "演示里还直接发给客户"),
    ("seg13", "老板让明天开会用 PPT"),
    ("seg14", "一句话交给主力电脑"),
    ("seg15", "读项目写大纲出设计"),
    ("seg16", "八页 PPT 自己生成好了"),
    ("seg17", "三个方向选了深色终端"),
    ("seg18", "成品已经存到了桌面"),
    ("seg19", "装法也不复杂"),
    ("seg20", "去仓库拿安装包就行"),
    ("seg21", "提示词和工具都在里面"),
    ("seg22", "先说一句安全边界"),
    ("seg23", "只给指定文件夹，别全盘"),
    ("seg24", "公网暴露有风险，想好再开"),
    ("seg25", "资源都在 ai 仓库共享群"),
    ("seg26", "评论区见，进群拿资源"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/muselink06/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
