import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/imagine_media"))
from raw_edge_tts import synth

SEGMENTS = [
    ("seg01", "打开就是今天的采矿圈"),
    ("seg02", "四条要点 一眼看完"),
    ("seg03", "评论区有我的 ai 仓库共享群"),
    ("seg04", "视频里的资源都在里面"),
    ("seg05", "一个站 盯住整个行业"),
    ("seg06", "先看全景 这个站有啥"),
    ("seg07", "五个页面 每天八点更新"),
    ("seg08", "今日要点 五到八条"),
    ("seg09", "每条都有发生啥和观点"),
    ("seg10", "还写对采矿意味着啥"),
    ("seg11", "山西三大智能监测"),
    ("seg12", "入井产量用电全监测"),
    ("seg13", "筛选按日期和状态"),
    ("seg14", "想看哪天点哪天"),
    ("seg15", "绿的黄的都能筛"),
    ("seg16", "验证网状图 最有意思"),
    ("seg17", "绿的就是两个源证实"),
    ("seg18", "黄的是只有一个来源"),
    ("seg19", "红的是冲突或者打不开"),
    ("seg20", "一眼看出哪条能信"),
    ("seg21", "趋势研判 写了三条"),
    ("seg22", "技术成熟政策设备成本"),
    ("seg23", "每条都有依据和风险"),
    ("seg24", "不写未来一定会怎样"),
    ("seg25", "技术图谱 分了五个区"),
    ("seg26", "智能采掘无人运输在试点"),
    ("seg27", "智能洗选还在待核"),
    ("seg28", "资料来源 一共十六个"),
    ("seg29", "十五个能打开 一个打不开"),
    ("seg30", "打不开的也写出来"),
    ("seg31", "每天八点 自动更新"),
    ("seg32", "不用一个个站去翻"),
    ("seg33", "打开就能看 免费"),
    ("seg34", "链接在评论区群里"),
    ("seg35", "资源都在 ai 仓库共享群"),
    ("seg36", "评论区见 进群拿资源"),
]

out_dir = os.path.expanduser("~/workspace/douyin-ai-video/media/mining09/tts")
os.makedirs(out_dir, exist_ok=True)
for name, text in SEGMENTS:
    path = os.path.join(out_dir, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"{name} SKIP (exists)", flush=True)
        continue
    n = synth(text, "zh-CN-XiaoxiaoNeural", path, rate="+10%")
    print(f"{name} OK: {n} bytes -> {path}", flush=True)
print("ALL DONE", flush=True)
