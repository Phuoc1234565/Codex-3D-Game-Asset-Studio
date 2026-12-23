"""Generate a compass card from line segments, with no external source files."""
from pathlib import Path
from math import sin, cos, tau
from PIL import Image, ImageDraw

def compass(path):
    card = Image.new("RGB", (640, 640), "#0c2440")
    pen = ImageDraw.Draw(card)
    for r in (266, 246, 160):
        pen.ellipse((320-r,320-r,320+r,320+r), outline="#6ab8c4", width=4)
    def point(i, radius):
        return (320+radius*sin(tau*i/48),320-radius*cos(tau*i/48))
    for i in range(48):
        pen.line((point(i,220 if i%3 else 206),point(i,236)), "#f8c064", 5)
    for i in range(0,48,6):
        tip = point(i,198 if i%12==0 else 132)
        pen.polygon([(320,320),point(i-3,54),tip], "#ffbd56" if i==0 else "#e3fbf6")
        pen.polygon([(320,320),point(i+3,54),tip], "#e45a40" if i==0 else "#3db7af")
    pen.ellipse((298,298,342,342), fill="#11283e", outline="#ffbc4b", width=7)
    path.parent.mkdir(exist_ok=True)
    with path.open("xb") as f:
        card.save(f, format="PNG")

if __name__ == "__main__":
    compass(Path(__file__).with_name("Cards") / "Compass.png")
