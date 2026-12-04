"""Refines logo direction U (two queens, mirror): variants, lockups, small sizes, animated version."""
import sys

OUT = sys.argv[1]
INK, IVORY, RED = "#0E0E10", "#F2EDE3", "#D7263D"

CROWN = "M26 40 L36 58 L39 33 L47 56 L50 28 L53 56 L61 33 L64 58 L74 40 L66 64 L34 64 Z"
BODY = "M35 66 L65 66 L63 72 Q58 76 62 82 L38 82 Q42 76 37 72 Z"
def queen(fill, x=0, y=0, s=1):
    balls = "".join(f'<circle cx="{cx}" cy="{cy}" r="5" fill="{fill}"></circle>' for cx, cy in ((26, 38), (39, 30), (50, 25), (61, 30), (74, 38)))
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="{CROWN}" fill="{fill}"></path>{balls}<path d="{BODY}" fill="{fill}"></path>'
            f'<rect x="30" y="83" width="40" height="5" rx="1.5" fill="{fill}"></rect><rect x="25" y="89" width="50" height="7" rx="2" fill="{fill}"></rect></g>')

_n = [0]
def uid(p):
    _n[0] += 1
    return f"{p}{_n[0]}"

def frame(inner, rounded=22):
    cid = uid("u")
    return (f'<defs><clipPath id="{cid}"><rect width="100" height="100" rx="{rounded}"></rect></clipPath></defs>'
            f'<g clip-path="url(#{cid})">{inner}</g>')

def u1(a=INK, b=RED, qa=IVORY, qb=INK):
    """Mirror: two queens side by side, each on its own colour."""
    return frame(f'<rect width="50" height="100" fill="{a}"></rect><rect x="50" width="50" height="100" fill="{b}"></rect>'
                 + queen(qa, 2, 16, .6) + queen(qb, 38, 16, .6))

def u2(a=INK, b=RED, qa=IVORY, qb=INK):
    """Diagonal: the board square cut corner to corner."""
    return frame(f'<rect width="100" height="100" fill="{a}"></rect><path d="M100 0 L100 100 L0 100 Z" fill="{b}"></path>'
                 + queen(qa, 0, 4, .56) + queen(qb, 44, 40, .56))

def u3(a=INK, b=RED, qa=IVORY, qb=INK, collar=False):
    """One queen split by the colour line: left half ivory on ink, right half ink on red."""
    l, r = uid("l"), uid("r")
    extra = ""
    if collar:
        extra = (f'<g clip-path="url(#{l})"><path d="M50 100 L50 74 L41 60 L37 74 L27 58 L25 78 L13 68 L16 100 Z" fill="{b}"></path></g>'
                 f'<g clip-path="url(#{r})"><path d="M50 100 L50 74 L59 60 L63 74 L73 58 L75 78 L87 68 L84 100 Z" fill="{a}"></path></g>')
    fangs = (f'<path d="M44.5 52 L47 60 L49.5 52 Z" fill="{b}"></path><path d="M50.5 52 L53 60 L55.5 52 Z" fill="{IVORY}"></path>') if collar else ""
    return frame(f'<defs><clipPath id="{l}"><rect width="50" height="100"></rect></clipPath><clipPath id="{r}"><rect x="50" width="50" height="100"></rect></clipPath></defs>'
                 f'<rect width="50" height="100" fill="{a}"></rect><rect x="50" width="50" height="100" fill="{b}"></rect>' + extra +
                 f'<g clip-path="url(#{l})">{queen(qa, 14, 6, .72)}</g><g clip-path="url(#{r})">{queen(qb, 14, 6, .72)}</g>' + fangs)

def u4():
    return u3(collar=True)

DROP = "M50 3 Q83 43 83 64 A33 33 0 1 1 17 64 Q17 43 50 3 Z"
def drop(inner, outline=True):
    cid = uid("d")
    line = f'<path d="{DROP}" fill="none" stroke="{IVORY}" stroke-width="2.6"></path>' if outline else ""
    return f'<defs><clipPath id="{cid}"><path d="{DROP}"></path></clipPath></defs><g clip-path="url(#{cid})">{inner}</g>{line}'

def split_bg(a, b, diag=False):
    if diag:
        return f'<rect width="100" height="100" fill="{a}"></rect><path d="M100 20 L100 100 L0 100 L0 90 Z" fill="{b}"></path>'
    return f'<rect width="50" height="100" fill="{a}"></rect><rect x="50" width="50" height="100" fill="{b}"></rect>'

def split_queen(qa, qb, x=22, y=34, s=.56, diag=False):
    l, r = uid("l"), uid("r")
    if diag:
        cl = f'<clipPath id="{l}"><path d="M0 0 L100 0 L100 20 L0 90 Z"></path></clipPath><clipPath id="{r}"><path d="M100 20 L100 100 L0 100 L0 90 Z"></path></clipPath>'
    else:
        cl = f'<clipPath id="{l}"><rect width="50" height="100"></rect></clipPath><clipPath id="{r}"><rect x="50" width="50" height="100"></rect></clipPath>'
    return (f'<defs>{cl}</defs><g clip-path="url(#{l})">{queen(qa, x, y, s)}</g><g clip-path="url(#{r})">{queen(qb, x, y, s)}</g>')

def d1(a=INK, b=RED, qa=IVORY, qb=INK):
    return drop(split_bg(a, b) + split_queen(qa, qb))

def d2(a=INK, b=RED, qa=IVORY, qb=INK):
    fangs = f'<path d="M45.6 64 L47.5 70 L49.4 64 Z" fill="{b}"></path><path d="M50.6 64 L52.5 70 L54.4 64 Z" fill="{IVORY}"></path>'
    return drop(split_bg(a, b) + split_queen(qa, qb) + fangs)

def d3(a=INK, b=RED, qa=IVORY, qb=INK):
    return drop(split_bg(a, b, diag=True) + split_queen(qa, qb, diag=True))

def d4(a=INK, b=RED, qa=IVORY, qb=INK):
    shine = f'<path d="M36 36 Q30 48 30 60" stroke="{IVORY}" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"></path>'
    return drop(f'<rect width="100" height="100" fill="{b}"></rect>' + shine + split_queen(qa, qb), outline=False)

def on_tile(inner, bg=INK):
    return frame(f'<rect width="100" height="100" fill="{bg}"></rect><g transform="translate(12 8) scale(.76)">{inner}</g>')

def svg(inner, size, label, cls=""):
    return f'<svg viewBox="0 0 100 100" width="{size}" height="{size}" role="img" aria-label="{label}" class="{cls}" style="display: block; flex-shrink: 0">{inner}</svg>'

VARIANTS = [
    ("U1", "Le miroir", "La piste d'origine, retravaillée : deux dames égales, chacune sur sa couleur. Simple, se lit comme « deux joueurs ».", u1),
    ("U2", "La diagonale", "La case coupée d'un coin à l'autre, une dame dans chaque triangle : plus dynamique, rappelle un échiquier vu de biais.", u2),
    ("U3", "La dame partagée", "Une seule dame, coupée en deux par la frontière des couleurs : ivoire d'un côté, noire de l'autre. La plus graphique, et la plus forte en petit.", lambda: u3()),
    ("U4", "La duchesse partagée", "U3 avec le col montant de vampire et deux crocs : le lien avec les Vespera, pour l'app et le mode histoire.", u4),
]

def wordmark(size=28, lab=RED, gambit=IVORY):
    return (f'<span style="font-family: Archivo, \'Arial Black\', sans-serif; font-weight: 900; font-stretch: 125%; font-size: {size}px; '
            f'letter-spacing: -0.02em; text-transform: uppercase; color: {gambit}; line-height: 1">Gambit<span style="color: {lab}">Lab</span></span>')

cards = ""
for code, name, idea, fn in VARIANTS:
    cards += f'''<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 14px; min-width: 0">
<div style="display: flex; justify-content: space-between"><span class="lbl" style="color: #F28A97">{code}</span><span class="lbl">{name}</span></div>
<div style="display: flex; justify-content: center; padding: 8px 0">{svg(fn(), 150, f"Logo {code}, {name}")}</div>
<div style="display: flex; align-items: center; justify-content: space-around; background: #0E0E10; border-radius: 14px; padding: 10px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 32, f"{code} en onglet")}<span style="font-size: 10px; color: #8E8A84">32 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 16, f"{code} en 16 px")}<span style="font-size: 10px; color: #8E8A84">16 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; background: #F2EDE3; border-radius: 10px; padding: 6px">{svg(fn(), 44, f"{code} sur fond clair")}<span style="font-size: 10px; color: #4A4742">fond clair</span></div>
</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #B5B0A8">{idea}</p>
</article>
'''

# Lockups and colour versions, built on U3 (the recommended one)
lock = f'''<section aria-label="Déclinaisons" style="display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 18px">
<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 22px">
<span class="lbl" style="color: #F28A97">Le logo complet (sur U3)</span>
<div style="display: flex; align-items: center; gap: 18px">{svg(u3(), 72, "Logo horizontal")}{wordmark(40)}</div>
<div style="display: flex; align-items: center; gap: 22px; flex-wrap: wrap">
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 22px; border-radius: 16px; background: #0E0E10">{svg(u3(), 64, "Logo empilé")}{wordmark(22)}</div>
<div style="display: flex; align-items: center; gap: 14px; padding: 18px 22px; border-radius: 16px; background: #F2EDE3">{svg(u3(INK, RED, IVORY, INK), 48, "Logo horizontal sur fond clair")}{wordmark(26, RED, "#0E0E10")}</div>
<div style="display: flex; align-items: center; gap: 14px; padding: 18px 22px; border-radius: 16px; background: #D7263D">{svg(u3(INK, IVORY, IVORY, INK), 48, "Logo sur fond rouge")}{wordmark(26, "#0E0E10", "#F2EDE3")}</div>
</div>
<p style="margin: 0; font-size: 13px; color: #B5B0A8">« Gambit » en ivoire, « Lab » en rouge, comme les deux dames. Sur fond rouge, la moitié rouge de l'icône passe en ivoire.</p>
</article>
<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 18px">
<span class="lbl" style="color: #F28A97">Animation du site</span>
<div style="display: flex; justify-content: center">{svg(u3(), 150, "Logo animé : les deux couleurs s'échangent", "swap")}</div>
<p style="margin: 0; font-size: 13px; line-height: 1.55; color: #B5B0A8">Sur le site, à l'arrivée puis au survol : la ligne de partage tourne d'un demi-tour et les couleurs s'échangent, comme deux joueurs qui changent de camp à la revanche. Dans l'app, la même animation sert d'écran de chargement. Elle s'arrête si l'appareil demande moins d'animations.</p>
</article>
</section>'''

DROPS = [
    ("G1", "Goutte partagée", "La dame partagée dans une goutte coupée en deux : encre à gauche, rouge à droite.", d1),
    ("G2", "Goutte aux crocs", "La même, avec deux crocs sous la couronne.", d2),
    ("G3", "Goutte en biais", "La frontière des couleurs en diagonale, comme le sang qui monte dans la goutte.", d3),
    ("G4", "Goutte rouge", "Une goutte toute rouge, avec un reflet ; c'est la dame qui est mi-ivoire, mi-noire.", d4),
]
dcards = ""
for code, name, idea, fn in DROPS:
    dcards += f'''<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 14px; min-width: 0">
<div style="display: flex; justify-content: space-between"><span class="lbl" style="color: #F28A97">{code}</span><span class="lbl">{name}</span></div>
<div style="display: flex; justify-content: center; padding: 6px 0">{svg(fn(), 160, f"Logo {code}, {name}, en goutte")}</div>
<div style="display: flex; align-items: center; justify-content: space-around; background: #0E0E10; border-radius: 14px; padding: 10px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(on_tile(fn()), 44, f"{code} en icône d'app")}<span style="font-size: 10px; color: #8E8A84">icône d'app</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 32, f"{code} en 32 px")}<span style="font-size: 10px; color: #8E8A84">32 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(fn(), 16, f"{code} en 16 px")}<span style="font-size: 10px; color: #8E8A84">16 px</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; background: #F2EDE3; border-radius: 10px; padding: 6px">{svg(fn(), 40, f"{code} sur fond clair")}<span style="font-size: 10px; color: #4A4742">fond clair</span></div>
</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #B5B0A8">{idea}</p>
</article>
'''
drops = f'''<section aria-label="En goutte de sang" style="display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-direction: column; gap: 8px; max-width: 820px">
<p class="lbl" style="margin: 0; color: #F28A97">Essai demandé · la goutte au lieu du carré</p>
<h2 style="margin: 0; font-family: Archivo, 'Arial Black', sans-serif; font-weight: 800; text-transform: uppercase; font-size: 34px">En goutte de sang</h2>
<p style="margin: 0; font-size: 15px; line-height: 1.55; color: #C9C4BC">La silhouette en goutte fait le lien direct avec les Vespera et se reconnaît même sans les couleurs. Les gouttes à moitié noires ont un fin contour ivoire, pour ne pas disparaître sur fond noir. Pour l'icône de l'app (qui doit rester carrée sur Windows et les téléphones), la goutte se pose sur un carré noir.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px">
{dcards}
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 28px; background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 24px">
<div style="display: flex; align-items: center; gap: 16px">{svg(d1(), 80, "Logo complet en goutte")}{wordmark(40)}</div>
<div style="display: flex; align-items: center; gap: 14px; padding: 16px 20px; border-radius: 16px; background: #F2EDE3">{svg(d4(), 56, "Goutte rouge sur fond clair")}{wordmark(26, RED, "#0E0E10")}</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{svg(d1(), 110, "Goutte animée", "swap")}<span style="font-size: 11px; color: #8E8A84">même animation d'échange</span></div>
</div>
</section>'''

html = f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Logo U affiné</title>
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
@keyframes logoSwap{{0%,35%{{transform:rotate(0deg);filter:none}}50%{{transform:rotate(180deg) scale(.92)}}65%,100%{{transform:rotate(180deg);filter:none}}}}
.swap{{animation:logoSwap 3.2s cubic-bezier(.7,0,.3,1) infinite alternate;transform-origin:50% 50%}}
@media (prefers-reduced-motion: reduce){{.swap{{animation:none}}}}
</style>
</helmet>
<div style="min-height: 2160px; box-sizing: border-box; background: #0E0E10; color: #F2EDE3; font-family: Inter, system-ui, sans-serif; padding: 56px max(16px, 4vw) 72px">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<header style="display: flex; flex-direction: column; gap: 10px; max-width: 820px">
<p class="lbl" style="margin: 0; color: #F28A97">(Logo, piste U retenue)</p>
<h1 style="margin: 0; font-family: Archivo, 'Arial Black', sans-serif; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; font-size: 52px; line-height: 1">Les deux dames</h1>
<p style="margin: 0; font-size: 17px; line-height: 1.55; color: #C9C4BC">Deux joueurs, deux couleurs, une partie : le logo raconte le jeu à deux et le miroir de l'histoire. Quatre façons de l'affiner, puis les déclinaisons. Ma recommandation : <strong style="color: #F2EDE3">U3</strong>, la plus forte en tout petit, et U4 pour le mode histoire.</p>
</header>
<section aria-label="Variantes" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px">
{cards}
</section>
{lock}
{drops}
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":2160}}}}'>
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
