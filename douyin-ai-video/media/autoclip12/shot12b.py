#!/usr/bin/env python3
"""Second pass screenshots for AutoClip 12 (2026-12-07).
Fixes shot12.py: README 'Inside the App' images live inside a collapsed
<details> (must expand first); site hero needs the cookie popup hidden.
- site-hero2.png: autoclip.tv hero, cookie popup hidden via CSS
- site-cases.png: autoclip.tv cases page (real finished clips)
- readme-result.png / readme-home.png: README app screenshots (details expanded)
- readme-table.png: README measured-runs table (7.5 min / ¥0.09)
- readme-examples.png: README Examples demo grid viewport
- readme-local.png: README 'Two ways to run it' (local-first) viewport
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

    # 1. site hero, cookie popup hidden
    page.goto("https://autoclip.tv/", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3500)
    page.evaluate("""() => {
      for (const el of document.querySelectorAll('div')) {
        if (el.textContent && el.textContent.includes('访问统计') && el.textContent.includes('PostHog')) {
          el.style.display = 'none';
        }
      }
    }""")
    page.wait_for_timeout(500)
    page.screenshot(path=os.path.join(OUT, "site-hero2.png"))
    print("site-hero2 done")

    # 2. cases page via nav
    page.locator("text=案例").first.click()
    page.wait_for_timeout(4000)
    page.screenshot(path=os.path.join(OUT, "site-cases.png"))
    print("site-cases done")

    # 3-7. README on repo page
    page.goto("https://github.com/zhouxiaoka/autoclip", wait_until="networkidle", timeout=90000)
    page.wait_for_timeout(3000)

    # expand the 'Inside the App' details block
    det = page.locator("summary", has_text="Inside the App").first
    det.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    det.click()
    page.wait_for_timeout(2500)

    img = page.locator('img[alt*="Finished clip"]').first
    img.scroll_into_view_if_needed()
    page.wait_for_timeout(1500)
    img.screenshot(path=os.path.join(OUT, "readme-result.png"))
    print("readme-result done")

    img2 = page.locator('img[alt*="Home screen"]').first
    img2.scroll_into_view_if_needed()
    page.wait_for_timeout(1500)
    img2.screenshot(path=os.path.join(OUT, "readme-home.png"))
    print("readme-home done")

    cell = page.locator("text=7.5 min / 10 clips").first
    cell.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)
    table = page.locator("table").filter(has_text="7.5 min / 10 clips").first
    table.screenshot(path=os.path.join(OUT, "readme-table.png"))
    print("readme-table done")

    h = page.locator("text=Vertical · Interview & Podcast").first
    h.scroll_into_view_if_needed()
    page.wait_for_timeout(1200)
    page.screenshot(path=os.path.join(OUT, "readme-examples.png"))
    print("readme-examples done")

    loc = page.locator("text=Two ways to run it").first
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(1000)
    page.screenshot(path=os.path.join(OUT, "readme-local.png"))
    print("readme-local done")

    browser.close()
print("DONE")
