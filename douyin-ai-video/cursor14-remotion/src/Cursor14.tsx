import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {LINES, SCENES} from "./timeline";

// Vertical 1080x1920 layout for Cursor 14. Same series style as the
// horizontal episodes: cream #F6EEDC, white card, red seal verdict,
// bottom big white outlined burned-in subtitle. No zoompan anywhere.
const CREAM = "#F6EEDC";
const CARD = "#FFFDF6";
const INK = "#2B2B26";
const MUTED = "#8A7D5F";
const RED = "#C0392B";
const YELLOW = "#FFD93D";
const YELLOW_TEXT = "#E8A100";
const BLUE = "#2E5E8C";
const CYAN = "#58C4DD";
const TRACK = "#EFE6CC";
const FONT = "'Noto Sans CJK SC', 'Noto Sans CJK', sans-serif";

type Scene = {id: string; kind: string; title: string; num: number; start: number; end: number};

const scenes = SCENES as unknown as Scene[];
const lines = LINES as unknown as {id: string; text: string; scene: string; start: number; end: number}[];

const Seal: React.FC<{text: string; size?: number; style?: React.CSSProperties}> = ({
  text,
  size = 48,
  style,
}) => (
  <div
    style={{
      border: `${Math.max(4, size / 11)}px solid ${RED}`,
      borderRadius: 12,
      color: RED,
      fontFamily: FONT,
      fontSize: size,
      fontWeight: 900,
      padding: `${size * 0.12}px ${size * 0.36}px`,
      transform: "rotate(-5deg)",
      backgroundColor: "rgba(255,253,246,0.85)",
      display: "inline-block",
      lineHeight: 1.1,
      ...style,
    }}
  >
    {text}
  </div>
);

const Subtitle: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 88,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        fontFamily: FONT,
        fontSize: 56,
        fontWeight: 900,
        color: "#fff",
        letterSpacing: 2,
        textShadow:
          "0 3px 0 #000, 3px 0 0 #000, -3px 0 0 #000, 0 -3px 0 #000, 3px 3px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 0 6px 12px rgba(0,0,0,0.45)",
      }}
    >
      {text}
    </div>
  </div>
);

const TopBar: React.FC<{scene: Scene}> = ({scene}) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 120,
      display: "flex",
      alignItems: "center",
      paddingLeft: 48,
      paddingRight: 48,
    }}
  >
    <div
      style={{
        backgroundColor: CYAN,
        color: "#0A0A0F",
        fontFamily: FONT,
        fontSize: 32,
        fontWeight: 900,
        borderRadius: 999,
        padding: "10px 28px",
      }}
    >
      AI · 上车合集
    </div>
    <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 900, color: INK, marginLeft: 24}}>
      Cursor 改名
    </div>
    <div style={{flex: 1}} />
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: MUTED}}>
      {scene.num} / {scenes.length}
    </div>
  </div>
);

const CardShell: React.FC<{children: React.ReactNode; opacity: number; dy: number}> = ({
  children,
  opacity,
  dy,
}) => (
  <div
    style={{
      position: "absolute",
      left: 48,
      top: 150,
      width: 984,
      height: 1560,
      backgroundColor: CARD,
      borderRadius: 28,
      boxShadow: "0 18px 48px rgba(60,45,10,0.16)",
      opacity,
      transform: `translateY(${dy}px)`,
    }}
  >
    {children}
  </div>
);

const ShotWindow: React.FC<{src: string; caption: string; w?: number; h?: number; fit?: "cover" | "contain"; bg?: string}> = ({
  src,
  caption,
  w = 888,
  h = 444,
  fit = "cover",
  bg = "#111",
}) => (
  <div>
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 18,
        overflow: "hidden",
        border: "3px solid #E8DFC8",
        backgroundColor: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img
        src={staticFile(src)}
        style={
          fit === "cover"
            ? {width: "100%", height: "100%", objectFit: "cover"}
            : {maxWidth: "100%", maxHeight: "100%", objectFit: "contain"}
        }
      />
    </div>
    <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
      {caption}
    </div>
  </div>
);

// Scene 1: result first — rename announcement screenshot + big result text.
const ResultScene: React.FC<{local: number; scene: Scene}> = ({local, scene}) => {
  const {fps} = useVideoConfig();
  const t2 = spring({frame: Math.max(0, local - 12), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  return (
    <CardShell opacity={1} dy={0}>
      <div style={{position: "absolute", left: 48, top: 44, width: 888}}>
        <ShotWindow src="rename-hero.png" caption="画面：grok.com 官方公告 · 2026-11-30" w={888} h={560} />
      </div>
      <div style={{position: "absolute", left: 48, top: 740, width: 888}}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 100,
            fontWeight: 900,
            color: INK,
            lineHeight: 1.15,
            transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
          }}
        >
          Cursor 改名了，
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 100,
            fontWeight: 900,
            color: YELLOW_TEXT,
            lineHeight: 1.15,
            transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
          }}
        >
          二十美元
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 100,
            fontWeight: 900,
            color: INK,
            lineHeight: 1.15,
            transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
          }}
        >
          变八美元
        </div>
        <div style={{display: "flex", marginTop: 52, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
          <Seal text="官方公告" size={52} />
        </div>
        <div style={{fontFamily: FONT, fontSize: 32, color: MUTED, marginTop: 40, lineHeight: 1.5, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
          现在叫 Grok Build
          <br />
          编辑器、会话都不变
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          bottom: 36,
          fontFamily: FONT,
          fontSize: 28,
          fontWeight: 700,
          color: MUTED,
          textAlign: "center",
        }}
      >
        来源：grok.com/news · 2026-11-30
      </div>
    </CardShell>
  );
};

// Scene 2: prices — official pricing cards + 3 rows.
const PRICE_ROWS = [
  {name: "免费", value: "$0", note: "零元就能用，额度有限"},
  {name: "Plus", value: "$8", note: "每月，新用户最便宜的付费档"},
  {name: "老用户", value: "$20", note: "以前的 Pro，原价能保留"},
];

const PriceScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 48, top: 40, right: 48}}>
        <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 900, color: INK}}>
          先看价格，变便宜了
        </div>
      </div>
      <div style={{position: "absolute", left: 48, top: 150, width: 888}}>
        <ShotWindow src="pricing-cards.png" caption="画面：grok.com/pricing 官方定价页 · 2026-12-10" w={888} h={444} />
      </div>
      <div style={{position: "absolute", left: 48, top: 700, right: 48}}>
        {PRICE_ROWS.map((r) => (
          <div key={r.name} style={{display: "flex", alignItems: "center", marginBottom: 40, height: 110}}>
            <div style={{width: 190, fontFamily: FONT, fontSize: 44, fontWeight: 900, color: INK}}>
              {r.name}
            </div>
            <div style={{width: 200, fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>
              {r.value}
            </div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: MUTED, lineHeight: 1.3}}>
              {r.note}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          bottom: 36,
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 700,
          color: MUTED,
          textAlign: "center",
        }}
      >
        Premium $30 · Super $100 · Ultra $200
      </div>
    </CardShell>
  );
};

// Scene 3: two cautions — free tier uses Grok's own models; Claude costs extra.
const NoteScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 48, top: 40, width: 888}}>
        <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 900, color: INK, lineHeight: 1.15}}>
          免费版先说清楚
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 26, marginBottom: 26}} />
        {[
          "免费版，用自家模型",
          "Claude 要另外花钱",
        ].map((b) => (
          <div
            key={b}
            style={{
              fontFamily: FONT,
              fontSize: 44,
              fontWeight: 700,
              color: INK,
              lineHeight: 1.3,
              marginBottom: 20,
              display: "flex",
            }}
          >
            <span style={{color: YELLOW_TEXT, marginRight: 16}}>▸</span>
            <span>{b}</span>
          </div>
        ))}
        <div
          style={{
            marginTop: 26,
            backgroundColor: "#FFF6D6",
            border: `2px solid ${YELLOW}`,
            borderRadius: 14,
            padding: "18px 24px",
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 900,
            color: INK,
            lineHeight: 1.5,
          }}
        >
          新套餐包含的用量只算 Grok 自家模型，第三方模型从第一次用就另收费
        </div>
      </div>
      <div style={{position: "absolute", left: 48, top: 760, width: 888, display: "flex", justifyContent: "center"}}>
        <ShotWindow src="free-plus-cards.png" caption="画面：grok.com/pricing · Free $0 / Plus $8" w={430} h={560} fit="contain" bg="#111" />
      </div>
      <div style={{position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "center"}}>
        <Seal text="别踩坑" size={52} />
      </div>
    </CardShell>
  );
};

const EndingScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const t1 = spring({frame: local, fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  const t2 = spring({frame: Math.max(0, local - 12), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 0, bottom: 0, textAlign: "center"}}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 108,
          fontWeight: 900,
          color: INK,
          lineHeight: 1.15,
          marginTop: 420,
          opacity: t1,
          transform: `translateY(${interpolate(t1, [0, 1], [40, 0])}px)`,
        }}
      >
        先下免费版，
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 108,
          fontWeight: 900,
          color: YELLOW_TEXT,
          lineHeight: 1.15,
          opacity: t2,
          transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
        }}
      >
        试试看
      </div>
      <div style={{fontFamily: FONT, fontSize: 56, color: INK, marginTop: 48, opacity: t2}}>
        下期见，继续上车
      </div>
      <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 64, opacity: t2}}>
        事实来源：docs.grok.com · grok.com · 2026-12-10
      </div>
    </div>
  );
};

export const Cursor14: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = scenes.find((s) => frame >= s.start && frame < s.end) ?? scenes[scenes.length - 1];
  const local = frame - scene.start;
  const active = [...lines].reverse().find((l) => frame >= l.start && frame < l.end + 12);

  return (
    <AbsoluteFill style={{backgroundColor: CREAM, fontFamily: FONT}}>
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          backgroundColor: "#FFF8E6",
          top: -180,
          right: -120,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          borderRadius: "50%",
          backgroundColor: "#F3E9CE",
          bottom: -160,
          left: -140,
        }}
      />
      <TopBar scene={scene} />
      {scene.kind === "result" && <ResultScene local={local} scene={scene} />}
      {scene.kind === "price" && <PriceScene local={local} />}
      {scene.kind === "note" && <NoteScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
