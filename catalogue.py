from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.lib.colors import HexColor
import json, os
base=os.path.dirname(__file__);rows=json.load(open(os.path.join(base,'fabrics.json')))
dest=os.path.join(base,'catalogue.pdf');c=canvas.Canvas(dest,pagesize=A4);W,H=A4
c.setTitle('Montlino | WLS Digital Collection');c.setAuthor('Montlino Fabric Studio - Assessment Prototype')
def t(x,y,s,size=10,font='Helvetica',color='#223634'):
 c.setFillColor(HexColor(color));c.setFont(font,size);c.drawString(x,y,s)
def photo(file,rect,x,y,w,h):
 im=ImageReader(file);iw,ih=im.getSize();a,b,cw,ch=rect
 sw,sh=iw*cw,ih*ch;scale=max(w/sw,h/sh)
 cx=(iw*a+sw/2)*scale;cy=(ih*(1-b-ch/2))*scale
 c.saveState();p=c.beginPath();p.rect(x,y,w,h);c.clipPath(p,stroke=0,fill=0)
 c.drawImage(file,x+w/2-cx,y+h/2-cy,iw*scale,ih*scale,mask='auto');c.restoreState()
pages=(len(rows)+3)//4
for page in range(pages):
 c.setFillColor(HexColor('#f8f6f0'));c.rect(0,0,W,H,fill=1,stroke=0)
 c.setFillColor(HexColor('#172a2b'));c.rect(0,H-139,W,139,fill=1,stroke=0)
 t(36,H-39,'M O N T L I N O',17,'Helvetica-Bold','#f4efe2')
 t(36,H-82,'The WLS Collection',33,'Times-Roman','#ffffff')
 t(36,H-109,'FABRIC ARCHIVE   /   WOOL, LINEN & SILK',10,'Helvetica','#d3b47b')
 c.setFillColor(HexColor('#b69a64'));c.rect(36,H-139,88,3,fill=1,stroke=0)
 for j,f in enumerate(rows[page*4:page*4+4]):
  x=36+(j%2)*266;y=H-169-(j//2)*282
  file=os.path.join(base,'tmp-jpg',f['code']+'.jpg')
  if not os.path.exists(file):file=os.path.join(base,f['src'])
  photo(file,f['crop'],x,y-154,253,154)
  t(x,y-173,f['code']+'  /  '+f['collection'],10,'Helvetica-Bold','#987745')
  name=f['name'].replace('·','-');size=14 if len(name)<32 else 12
  t(x,y-195,name,size,'Times-Bold')
  t(x,y-212,f['category'],10)
  t(x,y-228,f['composition'].replace('·','/'),8.4)
  if f.get('review'):t(x,y-242,'Provisional ID - label not visible. Verify before use.',8)
  else:t(x,y-242,'58 inch  /  Biella finish',9)
 c.setStrokeColor(HexColor('#c6b994'));c.line(36,65,W-36,65)
 t(36,48,'26 labelled samples + 1 pending review. Original sample photography.',8)
 t(36,35,'Images may vary by capture lighting, scan processing, print and display.',8)
 t(W-63,35,f'{page+1:02d}/{pages:02d}',9,'Helvetica-Bold')
 c.showPage()
c.save()
