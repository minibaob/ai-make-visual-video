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
const MONO = "'Noto Sans Mono', 'DejaVu Sans Mono', monospace";

type Scene = {id: string; kind: string; title: string; num: number; start: number; end: number};

const scenes = SCENES as unknown as Scene[];
const lines = LINES as unknown as {id: string; text: string; scene: string; start: number; end: number}[];

const Seal: React.FC<{text: string; size?: number; style?: React.CSSProperties}> = ({
  text,
  size = 56,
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
      bottom: 54,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        fontFamily: FONT,
        fontSize: 48,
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
      height: 96,
      display: "flex",
      alignItems: "center",
      paddingLeft: 64,
      paddingRight: 64,
    }}
  >
    <div
      style={{
        backgroundColor: CYAN,
        color: "#0A0A0F",
        fontFamily: FONT,
        fontSize: 30,
        fontWeight: 900,
        borderRadius: 999,
        padding: "8px 26px",
      }}
    >
      AI · 上车合集
    </div>
    <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: INK, marginLeft: 28}}>
      QBot 全渠道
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
      left: 80,
      top: 128,
      width: 1760,
      height: 752,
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

const ShotWindow: React.FC<{src: string; caption: string; fit?: "cover" | "contain"}> = ({
  src,
  caption,
  fit = "cover",
}) => (
  <div>
    <div
      style={{
        width: 760,
        height: 430,
        borderRadius: 18,
        overflow: "hidden",
        border: "3px solid #E8DFC8",
        backgroundColor: "#111",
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

const ResultScene: React.FC<{local: number; scene: Scene}> = ({local, scene}) => {
  const {fps} = useVideoConfig();
  const seg03 = lines.find((l) => l.id === "seg03");
  const capStart = seg03 ? seg03.start - scene.start : 60;
  const cap = spring({frame: Math.max(0, local - capStart), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  const t2 = spring({frame: Math.max(0, local - 12), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 0, bottom: 0}}>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 140,
          width: 1760,
          height: 736,
          backgroundColor: CARD,
          borderRadius: 28,
          boxShadow: "0 18px 48px rgba(60,45,10,0.16)",
        }}
      >
        <div style={{position: "absolute", left: 64, top: 36, width: 860}}>
          <div
            style={{
              width: 860,
              height: 540,
              borderRadius: 18,
              overflow: "hidden",
              border: "3px solid #E8DFC8",
              backgroundColor: "#111",
            }}
          >
            <Img
              src={staticFile("blog-hero.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：Qoder 官方博客 blog.qoder.com 2026-12-05
          </div>
        </div>
        <div style={{position: "absolute", left: 990, top: 44, width: 700}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 96,
              fontWeight: 900,
              color: INK,
              lineHeight: 1.1,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            一句话，
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 96,
              fontWeight: 900,
              color: YELLOW_TEXT,
              lineHeight: 1.1,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            团队自己开工
          </div>
          <div style={{display: "flex", marginTop: 36}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, lineHeight: 1.5}}>
            Qoder 官方博客
            <br />
            2026-12-05 实测
          </div>
        </div>
      </div>
    </div>
  );
};

const TrustScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 44, width: 760}}>
        <ShotWindow src="blog-hero.png" caption="官方博客 · blog.qoder.com" />
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="docs-qbot.png" caption="Qoder 官网 QBot 入口 · docs.qoder.com" />
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 560,
          fontFamily: FONT,
          fontSize: 58,
          fontWeight: 900,
          color: INK,
          textAlign: "center",
        }}
      >
        12 月 2 日发布 · 1000 积分限时领
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 650,
          fontFamily: FONT,
          fontSize: 26,
          color: MUTED,
          textAlign: "center",
        }}
      >
        来源：blog.qoder.com · docs.qoder.com · 2026-12-05
      </div>
    </CardShell>
  );
};

const OVERVIEW = [
  {name: "发布", value: "12月2日", note: "码上 2027 大会"},
  {name: "在线", value: "7×24", note: "云上干活，关机也不停"},
  {name: "积分", value: "1000", note: "订阅用户限时领，12-17 截止"},
  {name: "用户", value: "800万", note: "全球用户，数十万家企业"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          QBot 是啥，四个数讲清
        </div>
      </div>
      <div style={{position: "absolute", left: 64, top: 150, right: 64}}>
        {OVERVIEW.map((r) => (
          <div key={r.name} style={{display: "flex", alignItems: "center", marginBottom: 34, height: 96}}>
            <div style={{width: 200, fontFamily: FONT, fontSize: 40, fontWeight: 900, color: INK}}>
              {r.name}
            </div>
            <div
              style={{
                width: 340,
                fontFamily: FONT,
                fontSize: 64,
                fontWeight: 900,
                color: BLUE,
              }}
            >
              {r.value}
            </div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: MUTED}}>
              {r.note}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 30,
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 700,
          color: MUTED,
          textAlign: "center",
        }}
      >
        一句话交代目标，它自己拆任务干活，干完回来找你验收
      </div>
    </CardShell>
  );
};

type Feature = {
  name: string;
  big: string;
  unit: string;
  bullets: string[];
  shot: string;
  caption: string;
  seal: string;
  fit?: "cover" | "contain";
  note?: string;
  code?: string;
};

const FEATURES: Record<string, Feature> = {
  allday: {
    name: "7×24",
    big: "关机也不停",
    unit: "",
    bullets: ["云上干活，不用你盯", "电脑关了，它还继续", "半夜也在，替你推进"],
    shot: "blog-team.jpg",
    caption: "画面：Qoder 官方博客 2026-12-05",
    seal: "7×24",
    note: "云电脑默认 4 核 · 8GB · 30GB（docs.qoder.com）",
  },
  roles: {
    name: "分工",
    big: "各管一摊",
    unit: "",
    bullets: ["查资料的，查资料", "写文档的，写文档", "干完交接，不用你传话"],
    shot: "blog-hand.jpg",
    caption: "画面：Qoder 官方博客 2026-12-05",
    seal: "各管一摊",
  },
  local: {
    name: "本地+手机",
    big: "手机接着聊",
    unit: "",
    bullets: ["本地电脑，也能派活", "手机接着聊，进度同步", "授权才行，不乱动你的"],
    shot: "docs-qbot.png",
    caption: "画面：Qoder 官方文档 docs.qoder.com 2026-12-05",
    seal: "手机接着聊",
  },
  schedule: {
    name: "定时",
    big: "到点自己查",
    unit: "",
    bullets: ["每天早上，它自己查", "定时跟进，不用你催"],
    shot: "blog-cover.png",
    caption: "画面：Qoder 官方博客 2026-12-05",
    seal: "定时跟进",
  },
  credits: {
    name: "免费积分",
    big: "限时领 1000",
    unit: "",
    bullets: ["订阅用户，领一千积分", "十二月十七号，截止", "先到先得，领完再说"],
    shot: "forum-credits-vp.png",
    caption: "画面：Qoder 论坛公告 2026-12-05",
    seal: "限时领 1000",
  },
  forge: {
    name: "Forge",
    big: "交付率翻倍",
    unit: "",
    bullets: ["同场还有，Forge 模式", "交付率，三六变六五", "对话轮数，少了一半"],
    shot: "jqka-forge.png",
    caption: "画面：码上 2027 大会报道 2026-12-05",
    seal: "交付率翻倍",
  },
  dingyu: {
    name: "丁宇",
    big: "一个人指挥一队",
    unit: "",
    bullets: ["丁宇说，范式在变", "从等指令，到主动干", "一个人，指挥一支团队"],
    shot: "jqka-dingyu.png",
    caption: "画面：码上 2027 大会报道 2026-12-05",
    seal: "一个人指挥一队",
  },
};

const FeatureScene: React.FC<{local: number; kind: string}> = ({local, kind}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  const c = FEATURES[kind];
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          {c.name}
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>{c.big}</span>
          {c.unit && (
            <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: MUTED, marginLeft: 12}}>
              {c.unit}
            </span>
          )}
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {c.bullets.map((b) => (
          <div
            key={b}
            style={{
              fontFamily: FONT,
              fontSize: 36,
              fontWeight: 700,
              color: INK,
              lineHeight: 1.3,
              marginBottom: 12,
              display: "flex",
            }}
          >
            <span style={{color: YELLOW_TEXT, marginRight: 14}}>▸</span>
            <span>{b}</span>
          </div>
        ))}
        {c.code && (
          <div
            style={{
              marginTop: 18,
              backgroundColor: "#1E1E24",
              borderRadius: 12,
              padding: "16px 20px",
              fontFamily: MONO,
              fontSize: 27,
              fontWeight: 700,
              color: "#7EE787",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            $ {c.code}
          </div>
        )}
        {c.note && (
          <div
            style={{
              marginTop: 22,
              backgroundColor: "#FFF6D6",
              border: `2px solid ${YELLOW}`,
              borderRadius: 14,
              padding: "14px 22px",
              fontFamily: FONT,
              fontSize: 29,
              fontWeight: 900,
              color: INK,
              lineHeight: 1.4,
            }}
          >
            {c.note}
          </div>
        )}
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src={c.shot} caption={c.caption} fit={c.fit ?? "cover"} />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text={c.seal} size={52} />
        </div>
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
          fontSize: 112,
          fontWeight: 900,
          color: INK,
          lineHeight: 1.15,
          marginTop: 240,
          opacity: t1,
          transform: `translateY(${interpolate(t1, [0, 1], [40, 0])}px)`,
        }}
      >
        免费领积分，
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 112,
          fontWeight: 900,
          color: YELLOW_TEXT,
          lineHeight: 1.15,
          opacity: t2,
          transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
        }}
      >
        自己试试
      </div>
      <div style={{fontFamily: FONT, fontSize: 56, color: INK, marginTop: 40, opacity: t2}}>
        下期见，继续上车
      </div>
      <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 56, opacity: t2}}>
        事实来源：blog.qoder.com · docs.qoder.com · 2026-12-05
      </div>
    </div>
  );
};

const FEATURE_KINDS = ["allday", "roles", "local", "schedule", "credits", "forge", "dingyu"];

export const Qbot11: React.FC = () => {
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
      {scene.kind === "trust" && <TrustScene local={local} />}
      {scene.kind === "overview" && <OverviewScene local={local} />}
      {FEATURE_KINDS.includes(scene.kind) && <FeatureScene local={local} kind={scene.kind} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
