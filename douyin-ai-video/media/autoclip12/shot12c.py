#!/usr/bin/env python3
"""Third pass screenshots for AutoClip 12 (2026-12-07).
- readme-result2x.png / readme-home2x.png: README app screenshots at 2x DPR
  (1x element shots were only 608x423 / 392x273, too soft for 760x430 windows)
- readme-local.png: README 'Local-first by design' paragraph viewport
"""
import os
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/autoclip12/shots")
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1920, "height": 1080},
        device_scale_factor=2,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
    )
    page = ctx.new_page()
    page.goto("https://github.com/zhouxiaoka/autoclip", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3000)

    det = page.locator("summary", has_text="Inside the App").first
    det.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    det.click()
    page.wait_for_timeout(2500)

    img = page.locator('img[alt*="Finished clip"]').first
    img.scroll_into_view_if_needed()
    page.wait_for_timeout(1500)
    img.screenshot(path=os.path.join(OUT, "readme-result2x.png"))
    print("readme-result2x done")

    img2 = page.locator('img[alt*="Home screen"]').first
    img2.scroll_into_view_if_needed()
    page.wait_for_timeout(1500)
    img2.screenshot(path=os.path.join(OUT, "readme-home2x.png"))
    print("readme-home2x done")

    # back to 1x context for the local-first viewport shot
    ctx2 = browser.new_context(
        viewport={"width": 1920, "height": 1080},
        device_scale_factor=1,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
    )
    page2 = ctx2.new_page()
    page2.goto("https://github.com/zhouxiaoka/autoclip", wait_until="networkidle", timeout=90000)
    page2.wait_for_timeout(3000)
    loc = page2.locator("text=Local-first by design").first
    loc.scroll_into_view_if_needed()
    page2.wait_for_timeout(1200)
    page2.screenshot(path=os.path.join(OUT, "readme-local.png"))
    print("readme-local done")

    browser.close()
print("DONE")
