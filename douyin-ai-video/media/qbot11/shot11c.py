#!/usr/bin/env python3
"""QBot 11 screenshots, part 3.
- forum-full.png: full-page forum announcement (crop credits area later)
- jqka via https (http failed); fallback xinfinite.net topic 24208
  for the Forge numbers + Ding Yu quote element shots.
"""
import os
import traceback
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/qbot11/shots")
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1920, "height": 1080},
        device_scale_factor=1,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
        user_agent=("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"),
    )
    page = ctx.new_page()

    def shot(name, fn):
        try:
            fn()
            print(name, "done", flush=True)
        except Exception:
            print(name, "FAILED", flush=True)
            traceback.print_exc()

    def forum_full():
        page.goto("https://forum.qoder.com/t/introducing-qbot-your-24-7-ai-team/14445",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        page.screenshot(path=os.path.join(OUT, "forum-full.png"), full_page=True)

    def jqka():
        page.goto("https://field.10jqka.com.cn/20261204/c682546904.shtml",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        loc = page.locator("text=36%提升到65%").first
        loc.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        loc.screenshot(path=os.path.join(OUT, "jqka-forge.png"))
        loc2 = page.locator("text=智能体的范式正在从交互式走向主动式").first
        loc2.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        loc2.screenshot(path=os.path.join(OUT, "jqka-dingyu.png"))

    def xinfinite():
        page.goto("https://www.xinfinite.net/t/topic/24208",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        loc = page.locator("text=36% 提升至 65%").first
        loc.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        loc.screenshot(path=os.path.join(OUT, "jqka-forge.png"))
        loc2 = page.locator("text=智能体的范式正在从交互式走向主动式").first
        loc2.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        loc2.screenshot(path=os.path.join(OUT, "jqka-dingyu.png"))

    shot("forum-full", forum_full)
    shot("jqka-https", jqka)
    if not os.path.exists(os.path.join(OUT, "jqka-forge.png")):
        shot("xinfinite-fallback", xinfinite)
    browser.close()
print("DONE")
