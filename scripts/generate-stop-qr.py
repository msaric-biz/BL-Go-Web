# Requires reportlab and Pillow only for regenerating the static QR images.
from pathlib import Path
import json
from reportlab.graphics.barcode.qrencoder import QRCode, QRErrorCorrectLevel
from PIL import Image, ImageDraw
stops=json.loads(Path('dist/api/v1/network.json').read_text())['stops']
dest=Path('dist/qr');dest.mkdir(exist_ok=True)
for s in stops:
    qr=QRCode(None,QRErrorCorrectLevel.M)
    qr.addData(s['url'])
    qr.make()
    n=qr.getModuleCount();scale=4;border=4
    img=Image.new('1',((n+2*border)*scale,)*2,1);draw=ImageDraw.Draw(img)
    for row in range(n):
        for col in range(n):
            if qr.isDark(row,col):
                x=(col+border)*scale;y=(row+border)*scale
                draw.rectangle((x,y,x+scale-1,y+scale-1),fill=0)
    img.save(dest/(s['id']+'.png'),optimize=True)
print(f'Generated {len(stops)} QR codes')
