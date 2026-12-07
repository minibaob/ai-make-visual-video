#!/usr/bin/env python3
"""Crop/prepare real screenshots for Perplexity 13.
- disagree-top.png: top of the official 'Where Models Disagree' table
  (Perplexity Feb 5, 2026 launch post) -> result scene window 860x540 (1.593)
- disagree-mid.png: middle rows of the same table -> synthesis window 760x430 (1.767)
- picker.jpg: user's own phone screenshot of the model picker (334x426, used as-is, contain)
- search-menu.jpg / computer-reports.jpg: help-center screenshots, used as-is
- council-preview.png (decorative prism hero from a review page) is deleted: not a result shot.
"""
import os
import shutil
from PIL import Image

HOME = os.path.expanduser("~")
SHOTS = os.path.join(HOME, "workspace/douyin-ai-video/media/perplexity13/shots")
PUB = os.path.join(HOME, "workspace/douyin-ai-video/perplexity13-remotion/public")
os.makedirs(PUB, exist_ok=True)

# 1. disagree table crops (source 1600x1499). Row gaps measured 2026-12-07:
# header 205-225, row1 ends ~465, row2 ends ~700, row3 ends ~930,
# row4 ends ~1125, row5 ends ~1360. Crop only on gaps, never mid-row.
src = Image.open(os.path.join(SHOTS, "where-models-disagree.jpg")).convert("RGB")
print("disagree source:", src.size)
top = src.crop((40, 0, 1561, 955))          # title + header + rows 1-3, ratio 1.593
top.save(os.path.join(PUB, "disagree-top.png"))
print("disagree-top.png:", top.size)
mid = src.crop((9, 505, 1591, 1400))        # rows 2-5, ratio 1.768
mid.save(os.path.join(PUB, "disagree-mid.png"))
print("disagree-mid.png:", mid.size)
rows14 = src.crop((0, 245, 1600, 1155))      # header + rows 1-4, ratio 1.758
rows14.save(os.path.join(PUB, "disagree-rows14.png"))
print("disagree-rows14.png:", rows14.size)

# 2. user's picker screenshot (copy as-is, no upscale: 334x426 stays sharp in contain)
shutil.copy(os.path.join(HOME, "workspace/user/media_library/image/f9821e365ce24295295d57e73f507320.jpg"),
            os.path.join(PUB, "picker.jpg"))
print("picker.jpg copied")

# 3. help-center screenshots (as-is)
for f in ("search-menu-model-council.jpg", "computer-synthesis-reports.jpg"):
    shutil.copy(os.path.join(SHOTS, f), os.path.join(PUB, f))
    print(f, "copied")

# 4. remove decorative non-result image
p = os.path.join(SHOTS, "council-preview.png")
if os.path.exists(p):
    os.remove(p)
    print("council-preview.png removed (decorative, not a result shot)")
print("PREP DONE")
