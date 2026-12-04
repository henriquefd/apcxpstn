# Gera assets embutidos para a apresentação HTML:
#   css/fonts.css  -> Archivo variável em base64
#   js/assets.js   -> ícones Lucide (paths), logos SVG e fotos em duotone (data URI)
import base64, io, json, re
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance

WEB = Path(__file__).parent
ROOT = WEB.parent
A = ROOT / "assets"

# ---------- fontes ----------
def b64(p):
    return base64.b64encode(Path(p).read_bytes()).decode()

css = []
for style, f in (("normal", "archivo-latin.woff2"), ("italic", "archivo-italic-latin.woff2")):
    css.append(
        "@font-face{font-family:'Archivo';font-style:%s;font-weight:100 900;font-stretch:62%% 125%%;"
        "font-display:block;src:url(data:font/woff2;base64,%s) format('woff2');}" % (style, b64(WEB / "fonts" / f))
    )
(WEB / "css" / "fonts.css").write_text("\n".join(css), encoding="utf-8")

# ---------- ícones ----------
icons = {}
for svg in sorted((A / "icons_src").glob("*.svg")):
    s = svg.read_text(encoding="utf-8")
    inner = re.search(r"<svg[^>]*>(.*)</svg>", s, re.S).group(1)
    inner = re.sub(r"\s+", " ", inner).strip()
    icons[svg.stem] = inner

# ---------- logos ----------
def clean_svg(p):
    s = Path(p).read_text(encoding="utf-8")
    s = re.sub(r"<\?xml.*?\?>", "", s)
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    return re.sub(r"\s+", " ", s).strip()

logos = {
    "caixa": clean_svg(A / "web" / "caixa_logo_2026.svg"),
    "pestana": clean_svg(A / "web" / "pestana_logo.svg"),
}

# ---------- fotos ----------
INK = (14, 42, 71)
PAPER = (230, 236, 239)

def duotone(p, w, dark=INK, light=PAPER, contrast=1.15, q=78):
    im = Image.open(p).convert("L")
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageOps.colorize(im, dark, light)
    im.thumbnail((w, w))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

def color(p, w, q=80):
    im = Image.open(p).convert("RGB")
    im.thumbnail((w, w))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

imgs = {
    "portao": duotone(A / "img" / "portao_frontal.jpg", 1600),
    "portaoColor": color(A / "img" / "portao_frontal.jpg", 1600),
    "sol": duotone(A / "img" / "portao_sol.jpg", 1400),
    "laudo": duotone(A / "img" / "laudo_501.jpg", 1200),
    "pestana501": duotone(A / "web" / "foto_pestana_501.jpg", 900),
    "blocos": duotone(A / "img" / "blocos_b.jpg", 1400),
    "printCaixa": color(A / "web" / "print_caixa_501.png", 1640, 86),
    "printPestana": color(A / "web" / "print_pestana_lote.png", 1455, 86),
}

js = "// gerado por prep.py\nwindow.ICONS=%s;\nwindow.LOGOS=%s;\nwindow.IMG=%s;\n" % (
    json.dumps(icons, ensure_ascii=False),
    json.dumps(logos, ensure_ascii=False),
    json.dumps(imgs),
)
(WEB / "js" / "assets.js").write_text(js, encoding="utf-8")
print("icons", len(icons), "assets.js", len(js) // 1024, "KB", "fonts.css", (WEB / "css" / "fonts.css").stat().st_size // 1024, "KB")
