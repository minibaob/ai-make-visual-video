#!/usr/bin/env python3
"""Fresh screenshots for AutoClip 12 (2026-12-07), via Playwright + localproxy.
- repo-top.png: github.com/zhouxiaoka/autoclip viewport top (stars/forks visible)
- site-hero.png: autoclip.tv homepage hero (official site)
- readme-result.png: README 'Inside the App' finished-clip card (element shot)
- readme-home.png: README home screen (Link/File/Live Replay tabs, element shot)
- readme-table.png: README measured-runs table, 7.5 min / ¥0.09 row (element shot)
- readme-examples.png: README Examples demo grid (viewport shot, Douyin ZH clips)
"""
import os
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/autoclip12/shots")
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

    # 1. repo top (stars visible)
    page.goto("https://github.com/zhouxiaoka/autoclip", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(4000)
    page.screenshot(path=os.path.join(OUT, "repo-top.png"))
    print("repo-top done")

    # 2. official site hero
    page.goto("https://autoclip.tv/", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(4000)
    page.screenshot(path=os.path.join(OUT, "site-hero.png"))
    print("site-hero done")

    # 3-6. README rendered on the repo page (scroll targets)
    page.goto("https://github.com/zhouxiaoka/autoclip", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3000)

    # finished clip card (Inside the App, en-05-result-card.jpg)
    img = page.locator('img[alt*="Finished clip"]').first
    img.scroll_into_view_if_needed()
    page.wait_for_timeout(1200)
    img.screenshot(path=os.path.join(OUT, "readme-result.png"))
    print("readme-result done")

    # home screen (en-01-home.jpg)
    img2 = page.locator('img[alt*="Home screen"]').first
    img2.scroll_into_view_if_needed()
    page.wait_for_timeout(1200)
    img2.screenshot(path=os.path.join(OUT, "readme-home.png"))
    print("readme-home done")

    # measured runs table: the row with 7.5 min / 10 clips
    cell = page.locator("text=7.5 min / 10 clips").first
    cell.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    table = page.locator("table").filter(has_text="7.5 min / 10 clips").first
    table.screenshot(path=os.path.join(OUT, "readme-table.png"))
    print("readme-table done")

    # Examples demo grid viewport shot
    h = page.locator("text=Vertical · Interview & Podcast").first
    h.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)
    page.screenshot(path=os.path.join(OUT, "readme-examples.png"))
    print("readme-examples done")

    browser.close()
print("DONE")
