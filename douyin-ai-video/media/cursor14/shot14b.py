#!/usr/bin/env python3
"""Retry screenshots for Cursor 14: domcontentloaded + fixed wait, screenshot
whatever loaded (networkidle hangs on these JS-heavy pages)."""
import os
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/cursor14/shots")
os.makedirs(OUT, exist_ok=True)
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1600, "height": 1000},
        device_scale_factor=1,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
    )
    page = ctx.new_page()

    def grab(url, names, wait_ms=9000):
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=60000)
        except Exception as e:
            print(f"{url} goto exception (continuing): {type(e).__name__}")
        page.wait_for_timeout(wait_ms)
        for name, loc in names:
            try:
                if loc is None:
                    page.screenshot(path=os.path.join(OUT, name))
                else:
                    loc.screenshot(path=os.path.join(OUT, name))
                print(f"{name} done")
            except Exception as e:
                print(f"{name} FAIL: {e}")

    grab("https://docs.grok.com/x-subscription/pricing", [
        ("pricing-table.png", page.locator("table").first),
        ("pricing-full.png", None),
    ])
    grab("https://grok.com/news/cursor-is-now-grok-build", [
        ("rename-news.png", None),
    ])
    grab("https://cursor.com/", [
        ("cursor-home.png", None),
    ])
    browser.close()
print("DONE")
