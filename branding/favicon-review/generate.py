"""Generate review-only favicon derivatives. Never alter the approved source."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import hashlib
ROOT=Path(__file__).resolve().parents[2]
source=ROOT/"branding/epd/v1.0/approved-master.png"
assert hashlib.sha256(source.read_bytes()).hexdigest()=="b1deb80850abf2a1c80170c952a3ca0a7bf607094bc18bf6bda3b0d5c0e1d446"
im=Image.open(source).convert("RGB")
assert im.size==(1774,887)
# Locate saturated purple/yellow letter pixels above the lower wordmark.
area=im.crop((0,0,1774,650))
mask=area.point(lambda x:x) # retain source colors; detect bounds separately
points=[(x,y) for y in range(150,650) for x in range(1774) if max(area.getpixel((x,y)))-min(area.getpixel((x,y)))>85]
assert points
box=(min(x for x,y in points),min(y for x,y in points),max(x for x,y in points)+1,max(y for x,y in points)+1)
assert box[1]>150 and box[3]<650 and box[2]-box[0]>1000,box
letters=im.crop(box)
out=ROOT/"favicon-review-output";out.mkdir(exist_ok=True)
epd=Image.new("RGB",(512,512),"white")
letters.thumbnail((480,480),Image.Resampling.LANCZOS)
epd.paste(letters,((512-letters.width)//2,(512-letters.height)//2))
# EP uses the established parent website palette. Original geometric candidate, not an approved master.
ep=Image.new("RGB",(512,512),"#faf7ef")
d=ImageDraw.Draw(ep)
# Bold forward-slanted EP with aligned geometry, no decorative motifs.
d.polygon([(91,144),(265,144),(249,190),(138,190),(128,220),(226,220),(210,266),(113,266),(102,298),(213,298),(197,344),(24,344)],fill="#31533b")
d.polygon([(283,144),(401,144),(451,158),(476,195),(469,239),(439,269),(398,281),(319,281),(298,344),(240,344)],fill="#31533b")
d.polygon([(327,190),(395,190),(414,198),(418,213),(409,228),(390,235),(312,235)],fill="#faf7ef")
for name,img in (("ep",ep),("epd",epd)):
    img.save(out/f"{name}-512.png")
    for size in (16,32,48,64):
        img.resize((size,size),Image.Resampling.LANCZOS).save(out/f"{name}-{size}.png")
    img.save(out/f"{name}.ico",sizes=[(16,16),(32,32),(48,48),(64,64)])
sheet=Image.new("RGB",(760,360),"#eeeeee"); draw=ImageDraw.Draw(sheet)
for row,(name,img) in enumerate((("EP",ep),("EPD",epd))):
    y=row*180
    draw.text((12,y+12),name,fill="#222222")
    sheet.paste(img.resize((128,128),Image.Resampling.LANCZOS),(65,y+20))
    for x,size in zip((230,325,435),(16,32,48)):
        small=img.resize((size,size),Image.Resampling.LANCZOS)
        sheet.paste(small,(x,y+30))
        sheet.paste(small.resize((size*2,size*2),Image.Resampling.NEAREST),(x,y+85))
        draw.text((x,y+10),str(size)+" px",fill="#222222")
sheet.save(out/"preview.png")
print("Verified source SHA-256; EPD crop",box)
for p in sorted(out.iterdir()):
    print(p.name,p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest())
