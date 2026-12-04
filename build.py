# Junta tudo (CSS, fontes, GSAP, imagens e cenas) num único HTML que abre direto, sem servidor.
# uso: python build.py   ->  ../Apresentação Leilão.html
import re
from pathlib import Path

ROOT = Path(__file__).parent
OUT = ROOT.parent / 'Apresentação Leilão.html'

html = (ROOT / 'index.html').read_text(encoding='utf-8')


def css(m):
    return '<style>\n' + (ROOT / m.group(1)).read_text(encoding='utf-8') + '\n</style>'


def js(m):
    src = (ROOT / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n' + src + '\n</script>'


html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
assert 'href="css/' not in html and 'src="js/' not in html and 'src="vendor/' not in html
OUT.write_text(html, encoding='utf-8')
print('ok', OUT, f'{OUT.stat().st_size / 1e6:.2f} MB')
