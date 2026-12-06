#!/usr/bin/env python3
"""Fresh screenshots for QBot 11 (2026-12-05), via Playwright + localproxy.
- blog-hero.png: blog.qoder.com/qbot-launch viewport top (scene 1 first frame, trust left)
- docs-qbot.png: docs.qoder.com/qoder/qbot viewport top (trust right: Qoder official QBot entry)
- forum-credits.png: forum announcement element with the 1,000 credits line (scene 7)
- jqka-forge.png / jqka-dingyu.png: 10jqka article Forge numbers + Ding Yu quote (scenes 8/9)
- blog-team.png / blog-hand.png: blog article images (downloaded direct, scenes 3/4/5/6 crops)
"""
import os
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
    )
    page = ctx.new_page()

    # 1. blog hero
    page.goto("https://blog.qoder.com/qbot-launch", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(4000)
    page.screenshot(path=os.path.join(OUT, "blog-hero.png"))
    print("blog-hero done")

    # 2. docs QBot entry
    page.goto("https://docs.qoder.com/qoder/qbot", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(4000)
    page.screenshot(path=os.path.join(OUT, "docs-qbot.png"))
    print("docs-qbot done")

    # 3. forum credits line (element shot)
    page.goto("https://forum.qoder.com/t/introducing-qbot-your-24-7-ai-team/14445",
              wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3000)
    loc = page.locator("text=1,000 QBot credits").first
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    loc.screenshot(path=os.path.join(OUT, "forum-credits.png"))
    print("forum-credits done")

    # 4. 10jqka article: Forge numbers + Ding Yu quote
    page.goto("http://field.10jqka.com.cn/20261204/c682546904.shtml",
              wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3000)
    loc = page.locator("text=36%提升到65%").first
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    loc.screenshot(path=os.path.join(OUT, "jqka-forge.png"))
    print("jqka-forge done")
    loc2 = page.locator("text=智能体的范式正在从交互式走向主动式").first
    loc2.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    loc2.screenshot(path=os.path.join(OUT, "jqka-dingyu.png"))
    print("jqka-dingyu done")

    browser.close()
print("DONE")
