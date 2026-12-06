#!/usr/bin/env python3
"""QBot 11 screenshots, part 4: context-rich crops around key lines.
- forum-credits.png: clip around the '1,000 QBot credits' line
- jqka-forge.png: clip around the Forge 36%->65% sentence
- jqka-dingyu.png: clip around the Ding Yu paradigm quote (or '范式' line)
"""
import os
import traceback
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/qbot11/shots")
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")


def clip_shot(page, text, out, pad_top=200, pad_bottom=240):
    loc = page.locator(f"text={text}").first
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)
    box = loc.bounding_box()
    if not box:
        raise RuntimeError(f"no bounding box for {text!r}")
    vw, vh = 1920, 1080
    x = max(0, box["x"] - 60)
    y = max(0, box["y"] - pad_top)
    w = min(vw - x, box["width"] + 120)
    h = min(vh - y, box["height"] + pad_top + pad_bottom)
    page.screenshot(path=os.path.join(OUT, out), clip={"x": x, "y": y, "width": w, "height": h})
    print(out, "clip", (int(x), int(y), int(w), int(h)), flush=True)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1920, "height": 1080},
        device_scale_factor=1,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
        user_agent=UA,
    )
    page = ctx.new_page()

    def forum():
        page.goto("https://forum.qoder.com/t/introducing-qbot-your-24-7-ai-team/14445",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        clip_shot(page, "1,000 QBot credits", "forum-credits.png")

    def jqka():
        page.goto("https://field.10jqka.com.cn/20261204/c682546904.shtml",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        clip_shot(page, "36%提升到65%", "jqka-forge.png")
        try:
            clip_shot(page, "智能体的范式正在从交互式走向主动式", "jqka-dingyu.png")
        except Exception:
            print("dingyu exact quote not on 10jqka, trying 范式", flush=True)
            traceback.print_exc(limit=1)
            clip_shot(page, "范式", "jqka-dingyu.png")

    for name, fn in [("forum", forum), ("jqka", jqka)]:
        try:
            fn()
            print(name, "done", flush=True)
        except Exception:
            print(name, "FAILED", flush=True)
            traceback.print_exc()
    browser.close()
print("DONE")
