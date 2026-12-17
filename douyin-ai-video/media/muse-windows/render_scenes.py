from PIL import Image, ImageDraw, ImageFont
import os

W,H=1080,1920
OUT=os.path.expanduser('~/workspace/douyin-ai-video/media/muse-windows/scenes')
os.makedirs(OUT,exist_ok=True)
BOLD='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
REG='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
def F(sz,bold=True): return ImageFont.truetype(BOLD if bold else REG,sz,index=4)
CREAM=(255,246,232); INK=(35,32,28); RED=(200,48,38); TEAL=(0,128,128); ORANGE=(232,116,32); CARD=(255,255,255); MUT=(120,110,95)

cards=[
 ("微软商店 免费下","12月15日上架 · Muse from Meta",TEAL),
 ("Win10 也能装","19041+ · x64 / Arm64",ORANGE),
 ("下的是小安装器","下载后要手动运行才算装好",RED),
 ("认准发布者 Meta","别下到仿冒安装包",TEAL),
]
subs=[
 "Muse上Windows了",
 "12月15日上架微软商店\n免费，Win10也能装",
 "之前Windows只能用网页版\n现在桌面应用补齐了",
 "注意，商店里下的是小安装器\n下完要手动运行",
 "认准发布者Meta\n别下到仿冒包",
]
# highlight card indices per scene
hl=[[],[0,1],[1],[2],[3]]

def wrap_center(d,text,font,cx,y,fill,spacing=14):
    for line in text.split('\n'):
        bb=d.textbbox((0,0),line,font=font); w=bb[2]-bb[0]
        d.text((cx-w/2,y),line,font=font,fill=fill)
        y+=font.size+spacing
    return y

for scene in range(5):
    img=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(img)
    # top accent bar + series tag
    d.rectangle([0,0,W,18],fill=TEAL)
    d.rounded_rectangle([70,80,470,150],35,fill=INK)
    d.text((100,92),"AI 工具上车合集",font=F(42),fill=(255,255,255))
    # windows-ish 4 pane icon
    ix,iy,s,g=830,70,62,10
    for r in range(2):
        for c in range(2):
            col=[(0,164,239),(127,186,0),(243,83,37),(255,185,0)][r*2+c]
            d.rounded_rectangle([ix+c*(s+g),iy+r*(s+g),ix+c*(s+g)+s,iy+r*(s+g)+s],10,fill=col)
    # title
    wrap_center(d,"Muse上",F(118),W//2,210,INK,6)
    wrap_center(d,"Windows了",F(118),W//2,345,RED,6)
    d.rounded_rectangle([330,500,750,572],36,fill=(255,231,190),outline=ORANGE,width=3)
    wrap_center(d,"桌面应用补齐",F(46),W//2,512,(160,80,10))
    # cards
    y=640
    for i,(t,sub,col) in enumerate(cards):
        active=i in hl[scene]
        bg=(255,255,255) if active else (250,242,228)
        outline=col if active else (225,212,190)
        width=7 if active else 3
        d.rounded_rectangle([70,y,1010,y+190],36,fill=bg,outline=outline,width=width)
        d.ellipse([115,y+45,215,y+145],fill=col)
        num=str(i+1); f=F(58); bb=d.textbbox((0,0),num,font=f)
        d.text((165-(bb[2]-bb[0])/2,y+62),num,font=f,fill=(255,255,255))
        d.text((255,y+32),t,font=F(62),fill=INK)
        d.text((258,y+112),sub,font=F(40,False),fill=MUT)
        if active:
            d.rounded_rectangle([880,y+58,975,y+128],20,fill=RED)
            d.text((898,y+70),"重点",font=F(38),fill=(255,255,255))
        y+=222
    # subtitle bar
    d.rounded_rectangle([50,1600,1030,1830],36,fill=(25,25,25))
    lines=subs[scene].split('\n')
    sy=1645 if len(lines)==2 else 1685
    wrap_center(d,subs[scene],F(56),W//2,sy,(255,255,255),18)
    img.save(os.path.join(OUT,f'scene{scene+1}.png'))
print('done')
