#!/usr/bin/env python3
"""Fresh screenshots for Cursor 14 (2026-12-10), via Playwright (pw11 venv).
Egress goes through the env https_proxy (auth in URL). Targets:
- pricing-table.png: docs.grok.com/x-subscription/pricing price table
- rename-news.png: grok.com/news/cursor-is-now-grok-build hero
- cursor-home.png: cursor.com homepage hero
"""
import os
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/cursor14/shots")
os.makedirs(OUT, exist_ok=True)
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

proxy = {"server": "http://127.0.0.1:18080"}
print("proxy:", proxy["server"], "(local forward proxy, see localproxy.py)")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1600, "height": 1000},
        device_scale_factor=1,
        proxy=proxy,
        ignore_https_errors=True,
    )
    page = ctx.new_page()

    # 1. Pricing docs table
    try:
        page.goto("https://docs.grok.com/x-subscription/pricing",
                  wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(3000)
        tbl = page.locator("table").first
        if tbl.count() > 0:
            tbl.screenshot(path=os.path.join(OUT, "pricing-table.png"))
            print("pricing-table done")
        page.screenshot(path=os.path.join(OUT, "pricing-full.png"))
        print("pricing-full done")
    except Exception as e:
        print("pricing FAIL:", e)

    # 2. Rename announcement
    try:
        page.goto("https://grok.com/news/cursor-is-now-grok-build",
                  wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(3000)
        page.screenshot(path=os.path.join(OUT, "rename-news.png"))
        print("rename-news done")
    except Exception as e:
        print("rename FAIL:", e)

    # 3. Cursor homepage
    try:
        page.goto("https://cursor.com/", wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(3000)
        page.screenshot(path=os.path.join(OUT, "cursor-home.png"))
        print("cursor-home done")
    except Exception as e:
        print("cursor-home FAIL:", e)

    browser.close()
print("DONE")
