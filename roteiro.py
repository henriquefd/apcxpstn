# Gera o roteiro (TXT) a partir das falas guardadas em cada passo da apresentação.
# Lê as falas direto de js/e1.js, e3.js, e2.js, e4.js e fim.js, nessa ordem (via Node, sem navegador).
# uso: python roteiro.py   ->  ../Roteiro - Apresentação HTML.txt
import re, subprocess
from pathlib import Path

ROOT = Path(__file__).parent
PROJ = ROOT.parent
OUT = PROJ / 'Roteiro - Apresentação HTML.txt'

body = subprocess.run(['node', str(ROOT / 'roteiro_dump.js')], capture_output=True, check=True).stdout.decode('utf-8').strip('\n')

# visão geral: folhas por etapa
folhas = re.findall(r'^FOLHA (\d+) — (Início|Etapa \d|Fim): (.+)$', body, re.M)
geral = []
for et in ['Início', 'Etapa 1', 'Etapa 2', 'Etapa 3', 'Fim']:
    fs = [(n, t) for n, e, t in folhas if e == et]
    if not fs: continue
    geral.append(f'  {et}')
    geral += [f'    {n}  {t}' for n, t in fs]

old3 = (PROJ / 'Roteiro - Etapa 3.txt').read_text(encoding='utf-8').splitlines()
i_leis = next(i for i, l in enumerate(old3) if l.startswith('AS LEIS CITADAS'))
i_fim_leis = next(i for i in range(i_leis, len(old3)) if old3[i].startswith('====='))
i_gem = next(i for i, l in enumerate(old3) if l.startswith('CHECAGEM DA CONVERSA'))
fix = lambda ls: [l.replace('apê', 'apartamento').replace('Apê', 'Apartamento').replace('Etapa 3', 'Etapa 2').replace('etapa 3', 'etapa 2') for l in ls]
leis = fix(old3[i_leis:i_fim_leis])
gemini = fix(old3[i_gem - 1:])

head = f'''ROTEIRO — APRESENTAÇÃO EM HTML (Apto 501, Bloco 4, Porto Aurora)
========================================================================

COMO ABRIR
- Abra "Apresentação Leilão.html" no notebook, no Chrome ou no Edge. Funciona sem internet.
  (Num clone do repositório, abra o index.html da pasta: é a mesma apresentação.)
- Aperte F pra tela cheia (F de novo, ou Esc, pra sair).

COMO PASSAR
- Rodinha do mouse pra baixo: avança um passo. Pra cima: volta um passo.
  Cada movimento da rodinha é um passo; rolar várias vezes seguidas avança vários.
- Também funcionam: setas, Page Down/Up, espaço e Enter. Clique avança; botão direito volta.
- Home volta pro começo; End vai pro fim.
- N: mostra as suas falas do passo atual numa caixa por cima (aperte de novo pra esconder).
- M: abre o índice de folhas, pra pular direto pra uma parte.
- Régua na margem direita: um risquinho por folha, agrupados por etapa (1, 2, 3).
  Passar o mouse mostra o nome da folha; clicar pula pra ela, já tocando a entrada.
- B (ou a tecla ponto): tela preta, pra pausar e conversar. Aperte de novo pra voltar.
- Etiquetas com §: clicar abre o texto da lei. Clicar fora fecha.
- Etapa 2, folha "As oito dúvidas": clicar numa dúvida pula direto pra ela.
- Etapa 3, folha "Os números": dá pra arrastar a barrinha "E se a venda for por...?".
- Etapa 3, folha "Plano D, mês a mês", último passo: a barrinha "E se a casa vier depois?"
  empurra a compra da casa pra frente, até a chave em jul/28. Voltar um passo a zera.
- O "#" de cada passo abaixo é o endereço dele: abrir o arquivo com #NN no fim do
  endereço começa direto naquele passo.

ANTES DE APRESENTAR
- Abra uma vez no notebook e passe tudo rodando o mouse, pra conferir o ritmo.
- Os dados são de 03/12. Se for apresentar depois, confira no site da Caixa e no Pestana
  se o lote 323 continua sem lance e com a mesma forma de pagamento.
- Não precisa ler: são lembretes. Fale com as suas palavras.

AS FOLHAS
{chr(10).join(geral)}

========================================================================'''

text = head + '\n' + body + '\n\n========================================================================\nETAPA 2 — ' + '\n'.join(leis).rstrip() + '\n\n' + '\n'.join(gemini).rstrip() + '\n'
OUT.write_text(text, encoding='utf-8')
print('ok', OUT, len(text.splitlines()), 'linhas')
