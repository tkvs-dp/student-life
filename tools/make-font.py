"""
make-font.py ── 把 jf 粉圓體（約 5 MB）縮成只含本站用到的字的小檔案。

為什麼？整套中文字型有上萬個字，這個頁面只用到一百多個。
只留用得到的字，手機打開網頁時就不必等好幾 MB 的字型下載。

怎麼用（改了網頁文字、出現新的字時才需要重跑）：
  uv run --with fonttools --with brotli python tools/make-font.py 路徑/jf-openhuninn-2.1.ttf

字型授權：jf open 粉圓（SIL Open Font License 1.1）。
OFL 規定：改過的字型（子集也算）不能再用保留名稱「huninn」，
所以這裡把字型名稱改成「Student Round」。授權全文見 fonts/OFL.txt。
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
NEW_NAME = "Student Round"


def site_chars() -> str:
    """收集 index.html 與 js/ 裡出現過的所有字，再加上 ASCII。"""
    text = (ROOT / "index.html").read_text(encoding="utf-8")
    for js in (ROOT / "js").glob("*.js"):
        text += js.read_text(encoding="utf-8")
    text += "".join(chr(c) for c in range(0x20, 0x7F))
    return "".join(sorted(set(text)))


def main(src: str) -> None:
    chars = site_chars()
    font = TTFont(src)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    sub = subset.Subsetter(options)
    sub.populate(text=chars)
    sub.subset(font)

    # 依 OFL 改名：家族名、完整名稱、PostScript 名稱都換掉
    for rec in font["name"].names:
        if rec.nameID in (1, 4, 16):
            rec.string = NEW_NAME
        elif rec.nameID == 6:
            rec.string = NEW_NAME.replace(" ", "")
        elif rec.nameID == 3:
            rec.string = NEW_NAME + " subset"

    out = ROOT / "fonts" / "student-round.woff2"
    font.flavor = "woff2"
    font.save(out)
    print(f"{len(chars)} 個字 → {out.relative_to(ROOT)}（{out.stat().st_size // 1024} KB）")


if __name__ == "__main__":
    main(sys.argv[1])
