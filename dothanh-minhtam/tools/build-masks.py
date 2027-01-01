"""Sinh css/masks.css từ assets/decor/mask-*.png.

Trình duyệt chặn mask-image từ file:// nên mask được nhúng base64 vào CSS.
Chạy lại sau khi đổi file mask:  python3 tools/build-masks.py   (cần Pillow)
Mỗi file assets/decor/mask-<ten>.png -> biến CSS --mask-<ten>.
"""
import base64, io, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
lines = ["/* TỰ SINH bởi tools/build-masks.py từ assets/decor/mask-*.png — đừng sửa tay. */"]
for png in sorted((root / "assets/decor").glob("mask-*.png")):
    im = Image.open(png).convert("RGBA")
    im.thumbnail((400, 400))
    mask = Image.new("LA", im.size)
    mask.putdata([(0, a) for a in im.getchannel("A").getdata()])
    buf = io.BytesIO()
    mask.save(buf, "PNG", optimize=True)
    data = base64.b64encode(buf.getvalue()).decode()
    lines.append(f':root {{ --{png.stem}: url("data:image/png;base64,{data}"); }}')
(root / "css/masks.css").write_text("\n".join(lines) + "\n")
print("css/masks.css:", len(lines) - 1, "mask")
