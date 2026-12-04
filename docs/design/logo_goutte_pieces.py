"""G4 (red blood drop, piece split ivory / ink) declined with every chess piece."""
import sys, os, importlib.util

OUT = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
sys.argv = ["g", os.path.join(HERE, "_tmp_u.html")]
spec = importlib.util.spec_from_file_location("gu", os.path.join(HERE, "gen_logoU.py"))
U = importlib.util.module_from_spec(spec)
spec.loader.exec_module(U)
os.remove(os.path.join(HERE, "_tmp_u.html"))
INK, IVORY, RED = U.INK, U.IVORY, U.RED
uid, svg, wordmark, on_tile = U.uid, U.svg, U.wordmark, U.on_tile

BASE = '<rect x="30" y="83" width="40" height="5" rx="1.5"></rect><rect x="25" y="89" width="50" height="7" rx="2"></rect>'
BODY = '<path d="M35 66 L65 66 L63 72 Q58 76 62 82 L38 82 Q42 76 37 72 Z"></path>'

def king():
    return ('<rect x="47" y="10" width="6" height="20" rx="1"></rect><rect x="40" y="15" width="20" height="6" rx="1"></rect>'
            '<path d="M28 42 Q28 32 39 33 Q46 34 50 41 Q54 34 61 33 Q72 32 72 42 Q72 54 64 64 L36 64 Q28 54 28 42 Z"></path>' + BODY + BASE)
def queen():
    balls = "".join(f'<circle cx="{x}" cy="{y}" r="5"></circle>' for x, y in ((26, 38), (39, 30), (50, 25), (61, 30), (74, 38)))
    return ('<path d="M26 40 L36 58 L39 33 L47 56 L50 28 L53 56 L61 33 L64 58 L74 40 L66 64 L34 64 Z"></path>' + balls + BODY + BASE)
def rook():
    return ('<path d="M28 24 L38 24 L38 32 L45 32 L45 24 L55 24 L55 32 L62 32 L62 24 L72 24 L72 42 L65 48 L65 78 L35 78 L35 48 L28 42 Z"></path>' + BASE)
def bishop(slit):
    return ('<circle cx="50" cy="20" r="6"></circle><path d="M50 28 Q70 42 65 58 Q61 66 50 66 Q39 66 35 58 Q30 42 50 28 Z"></path>'
            f'<path d="M57 36 L45 52" stroke="{slit}" stroke-width="4" stroke-linecap="round"></path>' + BODY + BASE)
KNIGHT = ("M30 82 L72 82 L70 70 Q74 54 72 40 Q69 24 55 16 L51 5 L44 14 Q33 17 27 29 "
          "L18 46 Q16 53 23 55 L31 53 Q36 48 43 47 Q41 58 31 70 Z")
def knight(eye):
    return f'<path d="{KNIGHT}"></path><circle cx="46" cy="28" r="3.2" fill="{eye}"></circle>' + BASE
def pawn():
    return ('<circle cx="50" cy="40" r="13"></circle><path d="M40 54 L60 54 L57 60 Q55 70 62 80 L66 84 L34 84 L38 80 Q45 70 43 60 Z"></path>' + BASE)

def split(piece_left, piece_right, x=22, y=32, s=.56):
    l, r = uid("pl"), uid("pr")
    return (f'<defs><clipPath id="{l}"><rect width="50" height="100"></rect></clipPath><clipPath id="{r}"><rect x="50" width="50" height="100"></rect></clipPath></defs>'
            f'<g clip-path="url(#{l})"><g transform="translate({x} {y}) scale({s})" fill="{IVORY}">{piece_left}</g></g>'
            f'<g clip-path="url(#{r})"><g transform="translate({x} {y}) scale({s})" fill="{INK}">{piece_right}</g></g>')

SHINE = f'<path d="M36 36 Q30 48 30 60" stroke="{IVORY}" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"></path>'
def g4(inner, drop_fill=RED):
    return U.drop(f'<rect width="100" height="100" fill="{drop_fill}"></rect>' + SHINE + inner, outline=False)

def g_queen(): return g4(split(queen(), queen()))
def g_king(): return g4(split(king(), king()))
def g_rook(): return g4(split(rook(), rook()))
def g_bishop(): return g4(split(bishop(RED), bishop(RED)))
def g_knight(): return g4(split(knight(RED), knight(RED)))
def g_pawn(): return g4(split(pawn(), pawn(), y=34))
def g_couple():
    return g4(f'<g transform="translate(16 44) scale(.4)" fill="{IVORY}">{king()}</g><g transform="translate(44 44) scale(.4)" fill="{INK}">{queen()}</g>')
def g_fang_knight():
    fang = (f'<path d="M31.2 62 L33 69.5 L34.8 62 Z" fill="{IVORY}"></path>')
    return g4(split(knight(RED), knight(RED)) + fang)

PIECES = [
    ("Dame", "La G4 d'origine : la pièce la plus forte, et la Comtesse.", g_queen),
    ("Roi", "La croix du roi dépasse de la goutte : plus classique, se reconnaît de loin.", g_king),
    ("Tour", "Les créneaux font penser au château des Vespera.", g_rook),
    ("Fou", "La fente de la mitre devient une entaille rouge.", g_bishop),
    ("Cavalier", "La pièce la plus reconnaissable en silhouette, l'œil rouge.", g_knight),
    ("Pion", "Le plus simple, le plus lisible en 16 px : le gambit, c'est un pion offert.", g_pawn),
    ("Roi et dame", "Le couple, un ivoire et un noir : les deux joueurs, sans couper les pièces.", g_couple),
    ("Cavalier aux crocs", "Le cavalier avec un croc ivoire : le plus « vampire » de la série.", g_fang_knight),
]

cards = ""
for name, idea, fn in PIECES:
    cards += f'''<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 14px; min-width: 0">
<div style="display: flex; justify-content: space-between"><span class="lbl" style="color: #F28A97">G4</span><span class="lbl">{name}</span></div>
<div style="display: flex; justify-content: center; padding: 6px 0">{svg(fn(), 160, f"Goutte rouge, {name}")}</div>
<div style="display: flex; align-items: center; justify-content: space-around; background: #0E0E10; border-radius: 14px; padding: 10px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(on_tile(fn()), 44, f"{name} en icône d'app")}<span style="font-size: 10px; color: #8E8A84">icône d'app</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 32, f"{name} en 32 px")}<span style="font-size: 10px; color: #8E8A84">32 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 16, f"{name} en 16 px")}<span style="font-size: 10px; color: #8E8A84">16 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; background: #F2EDE3; border-radius: 10px; padding: 6px">{svg(fn(), 40, f"{name} sur fond clair")}<span style="font-size: 10px; color: #4A4742">fond clair</span></div>
</div>
<div style="display: flex; align-items: center; gap: 10px; justify-content: center">{svg(fn(), 34, f"{name} avec le nom")}{wordmark(20)}</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #B5B0A8">{idea}</p>
</article>
'''

html = f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Goutte rouge, les pièces</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&amp;family=JetBrains+Mono:wght@500&amp;family=Inter:wght@400;500;600;700&amp;display=swap">
<style>
body{{margin:0;background:#0E0E10}}
h1,h2,h3,strong{{font-stretch:118%}}
.lbl{{font-family:"JetBrains Mono",monospace;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#8E8A84}}
a{{color:#F28A97}}a:hover{{color:#F2EDE3}}
</style>
</helmet>
<div style="min-height: 1560px; box-sizing: border-box; background: #0E0E10; color: #F2EDE3; font-family: Inter, system-ui, sans-serif; padding: 56px max(16px, 4vw) 72px">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<header style="display: flex; flex-direction: column; gap: 10px; max-width: 820px">
<p class="lbl" style="margin: 0; color: #F28A97">(Logo, goutte rouge G4)</p>
<h1 style="margin: 0; font-family: Archivo, 'Arial Black', sans-serif; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; font-size: 52px; line-height: 1">Une goutte, six pièces</h1>
<p style="margin: 0; font-size: 17px; line-height: 1.55; color: #C9C4BC">La goutte rouge avec son reflet, et dedans chaque pièce des échecs, mi-ivoire, mi-noire. Plus deux variantes : le couple roi et dame, et le cavalier aux crocs.</p>
</header>
<section aria-label="Les pièces" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px">
{cards}
</section>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":1560}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
open(OUT, "w").write(html)
print("ok", len(html))
