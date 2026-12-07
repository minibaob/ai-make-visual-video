#!/usr/bin/env python3
"""Fresh screenshots for Perplexity 13 (2026-12-07), via Playwright + localproxy.
- help-fig1.png: help-center Model Council article, Figure 1 (official result example)
- help-fig3.png: same article, Figure 3 (model picker toggle)
- home-hero.png: perplexity.ai homepage viewport
- blog-fig.png: 'Introducing Model Council' blog, first figure (if it loads)
User's own phone screenshot of the model picker is used separately:
  workspace/user/media_library/image/f9821e365ce24295295d57e73f507320.jpg
"""
import os
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/perplexity13/shots")
os.makedirs(OUT, exist_ok=True)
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

    # 1. Help center article: figures
    try:
        page.goto("https://www.perplexity.ai/help-center/en/articles/13641704-what-is-model-council",
                  wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(4000)
        figs = page.locator("figure")
        print("figures found:", figs.count())
        for i in range(min(figs.count(), 5)):
            try:
                figs.nth(i).screenshot(path=os.path.join(OUT, f"help-fig{i+1}.png"))
                print(f"help-fig{i+1} done")
            except Exception as e:
                print(f"help-fig{i+1} FAIL: {e}")
        # fallback: full article viewport shot
        page.screenshot(path=os.path.join(OUT, "help-full.png"))
        print("help-full done")
    except Exception as e:
        print("help page FAIL:", e)

    # 2. Homepage
    try:
        page.goto("https://www.perplexity.ai/", wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(4000)
        page.screenshot(path=os.path.join(OUT, "home-hero.png"))
        print("home-hero done")
    except Exception as e:
        print("homepage FAIL:", e)

    # 3. Blog intro post
    try:
        page.goto("https://www.perplexity.ai/hub/blog/introducing-model-council",
                  wait_until="networkidle", timeout=90000)
        page.wait_for_timeout(4000)
        figs = page.locator("figure")
        print("blog figures found:", figs.count())
        if figs.count() > 0:
            figs.nth(0).screenshot(path=os.path.join(OUT, "blog-fig.png"))
            print("blog-fig done")
        page.screenshot(path=os.path.join(OUT, "blog-full.png"))
        print("blog-full done")
    except Exception as e:
        print("blog FAIL:", e)

    browser.close()
print("DONE")
