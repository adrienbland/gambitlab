"""Final logo (red drop, bishop split ivory / ink): standalone SVG files + the "Logo final" artboard."""
import sys, os, importlib.util

ARTBOARD, ASSETS = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
sys.argv = ["g", os.path.join(HERE, "_tmp_g4.html")]
spec = importlib.util.spec_from_file_location("g4", os.path.join(HERE, "gen_logoG4.py"))
G = importlib.util.module_from_spec(spec)
spec.loader.exec_module(G)
os.remove(os.path.join(HERE, "_tmp_g4.html"))
U = G.U
INK, IVORY, RED = U.INK, U.IVORY, U.RED
svg, wordmark, on_tile = U.svg, U.wordmark, U.on_tile
logo = G.g_bishop

def standalone(inner, w=100, h=100, vb="0 0 100 100", extra=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}">'
            f'<title>GambitLab</title>{extra}{inner}</svg>\n')

FONT = ("<defs><style>@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&amp;display=swap');"
        ".w{font-family:Archivo,'Arial Black',sans-serif;font-weight:900;font-stretch:125%;letter-spacing:-1px}</style></defs>")
os.makedirs(ASSETS, exist_ok=True)
files = {
    "gambitlab-goutte.svg": standalone(logo(), 512, 512),
    "gambitlab-icone-app.svg": standalone(on_tile(logo()), 1024, 1024),
    "gambitlab-favicon.svg": standalone(logo(), 32, 32),
    "gambitlab-logo-horizontal.svg": standalone(
        f'<g>{logo()}</g><text class="w" x="112" y="68" font-size="46" fill="{IVORY}">GAMBIT<tspan fill="{RED}">LAB</tspan></text>',
        480, 100, "0 0 480 100", FONT),
    "gambitlab-logo-horizontal-clair.svg": standalone(
        f'<g>{logo()}</g><text class="w" x="112" y="68" font-size="46" fill="{INK}">GAMBIT<tspan fill="{RED}">LAB</tspan></text>',
        480, 100, "0 0 480 100", FONT),
}
for name, content in files.items():
    open(os.path.join(ASSETS, name), "w", encoding="utf-8").write(content)

html = f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Logo final</title>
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
@keyframes drip{{0%,100%{{transform:translateY(0)}}50%{{transform:translateY(6px) scale(1.02,.98)}}}}
.drip{{animation:drip 2.6s ease-in-out infinite;transform-origin:50% 100%}}
@media (prefers-reduced-motion: reduce){{.drip{{animation:none}}}}
</style>
</helmet>
<div style="min-height: 1300px; box-sizing: border-box; background: #0E0E10; color: #F2EDE3; font-family: Inter, system-ui, sans-serif; padding: 56px max(16px, 4vw) 72px">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px">
<section aria-label="Le logo" style="display: flex; flex-wrap: wrap; align-items: center; gap: 48px">
<div style="flex: 0 0 auto">{svg(logo(), 320, "Logo GambitLab : goutte rouge, fou mi-ivoire mi-noir", "drip")}</div>
<div style="flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
<p class="lbl" style="margin: 0; color: #F28A97">(Logo final · choisi le 2026-12-04)</p>
<h1 style="margin: 0; font-family: Archivo, 'Arial Black', sans-serif; font-weight: 900; letter-spacing: -0.02em; text-transform: uppercase; font-size: 64px; line-height: .95">Gambit<span style="color: #D7263D">Lab</span></h1>
<p style="margin: 0; font-size: 17px; line-height: 1.6; color: #C9C4BC">Une goutte de sang, et dedans le fou, coupé entre l'ivoire et le noir : les deux camps d'une partie, et les Vespera. La fente de sa mitre est une entaille rouge.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<span style="font-size: 12px; font-weight: 600; padding: 6px 10px; border-radius: 999px; background: #1E1E22; color: #C9C4BC">Rouge #D7263D</span>
<span style="font-size: 12px; font-weight: 600; padding: 6px 10px; border-radius: 999px; background: #1E1E22; color: #C9C4BC">Ivoire #F2EDE3</span>
<span style="font-size: 12px; font-weight: 600; padding: 6px 10px; border-radius: 999px; background: #1E1E22; color: #C9C4BC">Encre #0E0E10</span>
</div>
</div>
</section>
<section aria-label="Versions" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px">
<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<span class="lbl">Avec le nom, fond sombre</span>
<div style="display: flex; align-items: center; gap: 14px">{svg(logo(), 64, "Logo horizontal")}{wordmark(34)}</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; align-self: center">{svg(logo(), 72, "Logo empilé")}{wordmark(22)}</div>
</article>
<article style="background: #F2EDE3; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<span class="lbl" style="color: #4A4742">Avec le nom, fond clair</span>
<div style="display: flex; align-items: center; gap: 14px">{svg(logo(), 64, "Logo horizontal sur fond clair")}{wordmark(34, RED, INK)}</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; align-self: center">{svg(logo(), 72, "Logo empilé sur fond clair")}{wordmark(22, RED, INK)}</div>
</article>
<article style="background: #17171A; border: 1px solid #2C2C31; border-radius: 22px; padding: 24px; display: flex; flex-direction: column; gap: 16px">
<span class="lbl">Icône d'app et petites tailles</span>
<div style="display: flex; align-items: flex-end; gap: 16px; flex-wrap: wrap">
{svg(on_tile(logo()), 96, "Icône d'app")}{svg(on_tile(logo()), 48, "Icône d'app 48")}{svg(logo(), 32, "32 px")}{svg(logo(), 24, "24 px")}{svg(logo(), 16, "16 px")}
</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #B5B0A8">L'icône d'app pose la goutte sur un carré noir (Windows et téléphones l'exigent) ; l'onglet du navigateur utilise la goutte seule.</p>
</article>
</section>
<p style="margin: 0; font-size: 13px; color: #8E8A84">Animation : la goutte « respire » légèrement, pour l'écran de chargement de l'app et l'accueil du site ; coupée si l'appareil demande moins d'animations. Fichiers prêts dans le dépôt : <code>docs/design/logo/</code>.</p>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":1300}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
open(ARTBOARD, "w", encoding="utf-8").write(html)
print("ok", sorted(files))
