#!/usr/bin/env python3
import math, os, wave, struct, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W,H=1080,1920
FPS=30; ROUNDS=8; PER=35
OUT=os.path.expanduser("~/workspace/douyin-pause-challenge")
FRAMES="/tmp/pi_frames"
os.makedirs(FRAMES,exist_ok=True)
FONT="/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
def font(size): return ImageFont.truetype(FONT,size,index=2)
def mono(size):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p,size)
    return font(size)

def ms_of(i): return round((i-21)*100/3)
seq=[ms_of(i) for i in range(PER)]
print("ms sequence:",seq)
assert seq[0]==-700 and seq[21]==0 and seq[34]==433 and seq.count(0)==1

def status(ms):
    if ms<=-500: return "太早了"
    if ms<=-100: return "早了"
    if ms<=-1: return "差一点！"
    if ms==0: return "正中靶心！"
    if ms<=200: return "砸穿了！"
    return "圆环碎了"

def centered(d,y,text,f,fill,stroke=0,sfill=(0,0,0)):
    bbox=d.textbbox((0,0),text,font=f,stroke_width=stroke)
    x=(W-(bbox[2]-bbox[0]))/2-bbox[0]
    d.text((x,y),text,font=f,fill=fill,stroke_width=stroke,stroke_fill=sfill)
    return bbox[3]-bbox[1]

# background base
def make_bg():
    img=Image.new("RGB",(W,H),(5,8,20))
    px=img.load()
    for y in range(H):
        t=y/H
        r=int(4+10*(1-t)); g=int(7+14*(1-t)); b=int(18+34*(1-t))
        for x in range(0,W,4):
            for dx in range(4):
                px[x+dx,y]=(r,g,b)
    # spotlight cone
    ov=Image.new("RGBA",(W,H),(0,0,0,0))
    d=ImageDraw.Draw(ov)
    d.polygon([(W/2-60,0),(W/2+60,0),(W/2+430,1420),(W/2-430,1420)],fill=(255,240,190,42))
    d.ellipse([W/2-430,1120,W/2+430,1450],fill=(255,240,190,36))
    ov=ov.filter(ImageFilter.GaussianBlur(60))
    img=Image.alpha_composite(img.convert("RGBA"),ov)
    # stars/dust
    d=ImageDraw.Draw(img)
    rnd=random.Random(42)
    for _ in range(140):
        x,y=rnd.uniform(0,W),rnd.uniform(0,1500)
        r=rnd.uniform(1,2.6); a=rnd.randint(40,130)
        d.ellipse([x-r,y-r,x+r,y+r],fill=(200,220,255,a))
    return img

BG=make_bg()
CX,CY=540,1180
SCALE=0.72

def gradient_color(t):
    # red orange yellow green yellow orange red
    stops=[(0,(230,30,30)),(0.22,(245,130,20)),(0.38,(250,210,40)),(0.5,(40,220,90)),(0.62,(250,210,40)),(0.78,(245,130,20)),(1,(230,30,30))]
    for (t0,c0),(t1,c1) in zip(stops,stops[1:]):
        if t<=t1:
            f=(t-t0)/(t1-t0)
            return tuple(int(c0[i]+(c1[i]-c0[i])*f) for i in range(3))
    return stops[-1][1]

for rnd in range(ROUNDS):
    for i in range(PER):
        ms=seq[i]
        img=BG.copy()
        d=ImageDraw.Draw(img,"RGBA")
        # titles
        centered(d,70,"快暂停！",font(118),(255,255,255),stroke=10)
        centered(d,205,"让 π 正好落进圆心",font(92),(255,255,255),stroke=8)
        centered(d,330,"在 π 落进圆环前 0 ms 极限拦住",font(52),(255,90,40),stroke=5)
        # motion trail for pi
        py=CY+ms*SCALE
        for k in range(1,5):
            ty=py-k*70-35
            if ms<-120:
                d.text((CX,ty),"π",font=font(240),fill=(95,78,38,255),anchor="mm",stroke_width=6,stroke_fill=(60,45,20,255))
        # ring
        if ms==0:
            ring=(60,255,120); glow=70
        elif ms>0:
            ring=(255,70,60); glow=0
        else:
            ring=(40,210,235); glow=0
        if glow:
            for r in range(292,212,-16):
                d.ellipse([CX-r,CY-r,CX+r,CY+r],outline=(22,105,55,255),width=10)
        for r,wdt in [(210,16),(150,10),(92,8)]:
            d.ellipse([CX-r,CY-r,CX+r,CY+r],outline=ring+(255,),width=wdt)
        d.ellipse([CX-14,CY-14,CX+14,CY+14],fill=ring+(255,))
        # cross ticks
        for ang in range(0,360,45):
            a=math.radians(ang)
            d.line([CX+225*math.cos(a),CY+225*math.sin(a),CX+252*math.cos(a),CY+252*math.sin(a)],fill=ring+(220,),width=8)
        # cracks when late
        if ms>0:
            n=min(10,3+ms//55)
            rndr=random.Random(7)
            for k in range(n):
                a=rndr.uniform(0,2*math.pi); length=120+ms*0.45+rndr.uniform(0,70)
                x1,y1=CX+40*math.cos(a),CY+40*math.sin(a)
                xm,ym=CX+length*0.55*math.cos(a+0.25),CY+length*0.55*math.sin(a+0.25)
                x2,y2=CX+length*math.cos(a),CY+length*math.sin(a)
                d.line([x1,y1,xm,ym,x2,y2],fill=(255,240,230,235),width=5)
            # shards
            for k in range(min(14,ms//35)):
                a=rndr.uniform(0,2*math.pi); dist=230+rndr.uniform(0,ms*0.35)
                sx,sy=CX+dist*math.cos(a),CY+dist*math.sin(a)
                d.polygon([(sx,sy),(sx+26,sy+8),(sx+8,sy+30)],fill=(255,90,70,220))
        # pi symbol
        d.text((CX+6,py-27),"π",font=font(250),fill=(90,50,0,200),anchor="mm",stroke_width=10,stroke_fill=(90,50,0,200))
        d.text((CX,py-35),"π",font=font(250),fill=(255,205,55,255),anchor="mm",stroke_width=8,stroke_fill=(140,85,0,255))
        if ms==0:
            centered(d,1420,"★ 0 ms 正中靶心 ★",font(58),(90,255,150),stroke=6)
        # HUD panel
        panel=[56,1548,1024,1856]
        d.rounded_rectangle(panel,radius=36,fill=(0,0,0,168),outline=(255,255,255,70),width=2)
        d.text((96,1576),f"第 {rnd+1}/8 轮",font=font(44),fill=(220,230,245,255))
        st=status(ms)
        st_color=(90,255,150) if ms==0 else ((255,90,70) if ms>0 else (255,255,255))
        d.text((92,1648),st,font=font(84),fill=st_color+(255,),stroke_width=4,stroke_fill=(0,0,0,255))
        ms_text=f"{ms:+d} ms" if ms!=0 else "0 ms"
        fms=mono(78)
        bbox=d.textbbox((0,0),ms_text,font=fms)
        d.text((1024-40-(bbox[2]-bbox[0]),1660),ms_text,font=fms,fill=(255,150,30,255),stroke_width=3,stroke_fill=(0,0,0,255))
        # scale bar piecewise so 0 at center
        bx0,bx1,by=100,980,1792
        for x in range(bx0,bx1):
            t=(x-bx0)/(bx1-bx0)
            d.line([x,by,x,by+22],fill=gradient_color(t)+(255,),width=1)
        # center green tick + label
        cxbar=(bx0+bx1)//2
        d.line([cxbar,by-14,cxbar,by+36],fill=(60,255,120,255),width=6)
        centered(d,1824,"正中靶心",font(30),(120,255,170))
        # white marker
        if ms<=0: frac=0.5*(1+ms/700)
        else: frac=0.5+0.5*(ms/433)
        mx=bx0+frac*(bx1-bx0)
        d.line([mx,by-18,mx,by+40],fill=(255,255,255,255),width=7)
        d.polygon([(mx-13,by-34),(mx+13,by-34),(mx,by-14)],fill=(255,255,255,255))
        img.convert("RGB").save(f"{FRAMES}/f{rnd*PER+i:04d}.png")
print("frames done",ROUNDS*PER)

# audio: ticks each frame, high tone at 0ms
sr=44100; dur=ROUNDS*PER/FPS
samples=[0.0]*int(sr*dur)
for rnd in range(ROUNDS):
    for i in range(PER):
        start=int((rnd*PER+i)/FPS*sr)
        ms=seq[i]
        if ms==0:
            freq,amp,length=1760,0.55,0.28
        elif ms<0:
            freq,amp,length=620+ (i/21)*620,0.30,0.055
        else:
            freq,amp,length=420,0.34,0.07
        n=int(sr*length)
        for k in range(n):
            if start+k<len(samples):
                env=math.exp(-k/(sr*0.035)) if ms!=0 else math.exp(-k/(sr*0.09))
                samples[start+k]+=amp*env*math.sin(2*math.pi*freq*k/sr)
        if ms>200:  # crash-ish noise burst once at +233
            if i==28:
                rndr=random.Random(rnd)
                for k in range(int(sr*0.18)):
                    if start+k<len(samples):
                        samples[start+k]+=0.25*math.exp(-k/(sr*0.05))*rndr.uniform(-1,1)
peak=max(abs(s) for s in samples) or 1
scale=min(1.0,0.89/peak)
with wave.open(f"{OUT}/audio.wav","wb") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
    wf.writeframes(b"".join(struct.pack("<h",int(max(-1,min(1,s*scale))*32767)) for s in samples))
print("audio done peak",peak)
