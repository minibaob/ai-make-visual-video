#!/usr/bin/env python3
"""Screenshot README code blocks at 2x DPR for crisp evidence windows."""
import os
from playwright.sync_api import sync_playwright

OUT = os.path.expanduser("~/workspace/douyin-ai-video/media/magpie10/shots")
EXE = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")

JS = """(kind) => {
  const art = document.querySelector('article.markdown-body');
  const rectOf = (el) => { const r = el.getBoundingClientRect();
    return {x: r.x, y: r.y, width: r.width, height: r.height}; };
  if (kind === 'export') {
    const pre = [...art.querySelectorAll('pre')].find(pr => pr.textContent.includes('OPENAI_BASE_URL'));
    pre.scrollIntoView({block: 'center', behavior: 'instant'});
    return rectOf(pre);
  }
  if (kind === 'install') {
    const pre = [...art.querySelectorAll('pre')].find(pr => pr.textContent.includes('install.sh | sh'));
    pre.scrollIntoView({block: 'center', behavior: 'instant'});
    return rectOf(pre);
  }
  return null;
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=EXE, args=["--no-sandbox", "--disable-gpu"])
    ctx = browser.new_context(
        viewport={"width": 1920, "height": 1200},
        device_scale_factor=2,
        proxy={"server": "http://127.0.0.1:18080"},
        ignore_https_errors=True,
    )
    page = ctx.new_page()
    page.goto("https://github.com/yetone/magpie", wait_until="domcontentloaded", timeout=90000)
    page.wait_for_timeout(6000)
    for kind, name in [("export", "readme-export.png"), ("install", "readme-install.png")]:
        rect = page.evaluate(JS, kind)
        page.wait_for_timeout(600)
        print(kind, rect)
        page.screenshot(path=os.path.join(OUT, name), clip=rect)
    browser.close()
print("DONE")
