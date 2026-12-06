#!/usr/bin/env python3
"""Fresh screenshots for QBot 11 (2026-12-05), part 2.
blog-hero.png already captured. Uses domcontentloaded + fixed waits
(networkidle never fires on docs.qoder.com). Each step guarded so one
failure does not kill the rest."""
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
    )
    page = ctx.new_page()

    def shot(name, fn):
        try:
            fn()
            print(name, "done", flush=True)
        except Exception:
            print(name, "FAILED", flush=True)
            traceback.print_exc()

    def docs_qbot():
        page.goto("https://docs.qoder.com/qoder/qbot", wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(6000)
        page.screenshot(path=os.path.join(OUT, "docs-qbot.png"))

    def forum_credits():
        page.goto("https://forum.qoder.com/t/introducing-qbot-your-24-7-ai-team/14445",
                  wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(5000)
        loc = page.locator("text=1,000 QBot credits").first
        loc.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        loc.screenshot(path=os.path.join(OUT, "forum-credits.png"))

    def jqka():
        page.goto("http://field.10jqka.com.cn/20261204/c682546904.shtml",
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

    shot("docs-qbot", docs_qbot)
    shot("forum-credits", forum_credits)
    shot("jqka", jqka)
    browser.close()
print("DONE")
