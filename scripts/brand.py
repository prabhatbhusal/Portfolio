"""Run from the project root with fonttools and brotli installed."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.varLib.instancer import instantiateVariableFont
import shutil, struct, subprocess, zipfile

root = Path("brand")
public = Path("public")
font = TTFont("src/app/inter.woff2")
em = font["head"].unitsPerEm
palette = {"light": ("#FAFAF8","#171717","#345D55"), "dark": ("#111214","#F3F3F1","#A1C9BD")}
def lettering(lines, weight=680, spacing=-.06):
    face = instantiateVariableFont(font, {"wght":weight})
    glyphs = face.getGlyphSet()
    bounds = BoundsPen(glyphs)
    paths = ""
    for row, line in enumerate(lines):
        x = 0
        for ch in line:
            glyph = glyphs[face.getBestCmap()[ord(ch)]]
            pen = SVGPathPen(glyphs, ntos=lambda x:str(round(x)))
            matrix = (1,0,0,-1,round(x),round(row*em*.92))
            for target in [pen,bounds]:
                glyph.draw(TransformPen(target,matrix))
            if ch != " ":
                paths += '<path'+(' class="dot" fill="ACCENT"' if ch=="." else '')+' d="'+pen.getCommands()+'"/>'
            x += glyph.width + em*spacing
    left,top,right,bottom=bounds.bounds
    return (right-left,bottom-top,f'<g fill="INK" transform="translate({-left} {-top})">{paths}</g>')

def place(mark,x,y,width):
    return f'<g transform="translate({x} {y}) scale({width/mark[0]})">{mark[2]}</g>'

def save(path,width,height,body,theme="light",transparent=False,mono=False,adaptive=False):
    path.parent.mkdir(parents=True,exist_ok=True)
    bg,ink,dot=palette[theme]
    style='<style>@media(prefers-color-scheme:dark){rect{fill:#111214}g[fill]{fill:#F3F3F1}.dot{fill:#A1C9BD}}</style>' if adaptive else ''
    rect='' if transparent else f'<rect width="100%" height="100%" fill="{bg}"/>'
    paths=body.replace("INK",ink).replace("ACCENT",ink if mono else dot)
    path.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}">{style}{rect}{paths}</svg>')

marks={"horizontal":lettering(["Prabhat Bhusal."]),"stacked":lettering(["Prabhat","Bhusal."]),"monogram":lettering(["PB."],720,-.055)}
for name,mark in marks.items():
    for theme in palette:
        for variant in ["solid","transparent","mono"]:
            save(root/"logos"/name/f"{theme}-{variant}.svg",2400,round(2200*mark[1]/mark[0])+200,place(mark,100,100,2200),theme,variant!="solid",variant=="mono")
for family in ["monogram","stacked"]:
    for theme in ["light","dark","adaptive"]:
        folder=root/"icons"/family/theme
        for name,w in [("favicon",930),("maskable",660),("app",810)]:
            mark=marks[family]
            save(folder/(name+".svg"),1024,1024,place(mark,(1024-w)/2,(1024-w*mark[1]/mark[0])/2,w), "dark" if theme=="dark" else "light",adaptive=theme=="adaptive")
role=lettering(["Full-Stack & Game Developer"],490,-.035)
domain=lettering(["prabhatbhusal.com.np"],520,-.02)
save(root/"og.svg",1200,630,place(marks["horizontal"],84,189,990)+place(role,88,350,622)+
     '<path d="M84 492H1116" stroke="#CFD7D3" stroke-width="2"/><path d="M84 492H146" stroke="ACCENT" stroke-width="3"/>'+place(domain,86,528,246))
shutil.copy("src/app/inter-license.txt",root/"Inter-OFL.txt")
subprocess.run(["node","scripts/generate-og.mjs"],check=True)
for folder in (root/"icons").glob("*/*"):
    sizes=[16,32,48]
    parts=[(folder/f"favicon-{n}x{n}.png").read_bytes() for n in sizes]
    offset=6+16*len(parts)
    header=struct.pack("<HHH",0,1,len(parts))
    for n,data in zip(sizes,parts):
        header+=struct.pack("<BBBBHHII",n,n,0,0,1,32,len(data),offset)
        offset+=len(data)
    (folder/"favicon.ico").write_bytes(header+b"".join(parts))
for f in (root/"icons/stacked/light").iterdir():
    if f.suffix!=".svg": shutil.copy(f,public)
shutil.copy(root/"icons/stacked/adaptive/favicon.svg",public)
with zipfile.ZipFile("Prabhat-Bhusal-brand.zip","w",zipfile.ZIP_DEFLATED) as package:
    for f in root.rglob("*"):
        if f.is_file(): package.write(f)
