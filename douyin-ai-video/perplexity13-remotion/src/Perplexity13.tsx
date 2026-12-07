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
      Perplexity 全渠道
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

const ShotWindow: React.FC<{src: string; caption: string; fit?: "cover" | "contain"; bg?: string}> = ({
  src,
  caption,
  fit = "cover",
  bg = "#111",
}) => (
  <div>
    <div
      style={{
        width: 760,
        height: 430,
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
              backgroundColor: "#fff",
            }}
          >
            <Img
              src={staticFile("disagree-top.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：Perplexity 官方示例 · 2026-02-05 发布文
          </div>
        </div>
        <div style={{position: "absolute", left: 990, top: 44, width: 700}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 88,
              fontWeight: 900,
              color: INK,
              lineHeight: 1.1,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            一个问题，
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 88,
              fontWeight: 900,
              color: YELLOW_TEXT,
              lineHeight: 1.1,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            三个答案
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 88,
              fontWeight: 900,
              color: INK,
              lineHeight: 1.1,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            合成一个
          </div>
          <div style={{display: "flex", marginTop: 36, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, lineHeight: 1.5, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
            官方示例分歧表
            <br />
            三家模型哪里不一样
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
        <ShotWindow src="picker.jpg" caption="用户手机实拍 · 模型列表 2026-12-07" fit="contain" bg="#111" />
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="search-menu-model-council.jpg" caption="Perplexity 帮助中心 · 搜索菜单" />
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
        Max 档才有 · 200 美元/月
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
        来源：perplexity.ai 帮助中心 · 2026-12-07
      </div>
    </CardShell>
  );
};

const OVERVIEW = [
  {name: "免费", value: "$0", note: "基础模型，每天 3 次 Pro 搜索"},
  {name: "Pro", value: "$20", note: "能选模型，深度研究"},
  {name: "Max", value: "$200", note: "才有 Council，每月"},
  {name: "一次", value: "3 个", note: "网页版固定三个，可换"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          Perplexity 是啥，四个数讲清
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
        一个问题，三个模型同时答，合成一个答案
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
  bg?: string;
  note?: string;
  code?: string;
};

const FEATURES: Record<string, Feature> = {
  howto: {
    name: "怎么用",
    big: "点一下就行",
    unit: "",
    bullets: ["打开首页，点搜索", "选 Model Council", "打出问题，按回车"],
    shot: "search-menu-model-council.jpg",
    caption: "画面：Perplexity 帮助中心 · 搜索菜单",
    seal: "点一下就行",
  },
  models: {
    name: "三个模型",
    big: "各一家顶级",
    unit: "",
    bullets: ["三个模型，各一家", "不喜欢，随时换", "深度思考，也能调"],
    shot: "picker.jpg",
    caption: "画面：用户手机实拍 · 模型列表 2026-12-07",
    seal: "随便换",
    fit: "contain",
    bg: "#111",
    note: "列表：Opus 5.5 · Sonnet 5.5 · Fable 5.2 · GPT-6.2 Astra / Sol · GLM 5.3 · Kimi K3.1 Pro（2026-12-07 实拍）",
  },
  synthesis: {
    name: "合成答案",
    big: "一致分歧都标出",
    unit: "",
    bullets: ["三份答案，放一起", "合成模型，来汇总", "一致分歧，都标出"],
    shot: "disagree-mid.png",
    caption: "画面：Perplexity 官方示例 · 分歧表",
    seal: "都标出来",
    note: "合成答案分三块：一致 / 分歧 / 只有一家提到的发现",
  },
  free: {
    name: "免费版",
    big: "零元就能用",
    unit: "",
    bullets: ["免费版，零元就能用", "每天三次 Pro 搜索", "但它没有 Council"],
    shot: "search-menu-model-council.jpg",
    caption: "画面：Perplexity 帮助中心 · Model council 带 Max 标",
    seal: "没有 Council",
  },
  plans: {
    name: "档位",
    big: "Pro 二十 Max 两百",
    unit: "",
    bullets: ["Pro 二十，能选模型", "深度研究，也有了", "Max 两百，才有它"],
    shot: "computer-synthesis-reports.jpg",
    caption: "画面：Perplexity Computer 示例 · 帮助中心",
    seal: "Pro 没有",
    fit: "contain",
    bg: "#fff",
    note: "Pro 想用 Council：去 Computer 里，按积分花",
  },
  worth: {
    name: "值不值",
    big: "按需上车",
    unit: "",
    bullets: ["两百美金，值不值", "天天查资料，再考虑", "偶尔问问，免费够"],
    shot: "disagree-rows14.png",
    caption: "画面：Perplexity 官方示例 · 分歧表",
    seal: "别冲动",
    note: "Max 200 美元/月，约 1330 元（按 1 美元 ≈ 6.66 元）",
  },
  summary: {
    name: "汇总",
    big: "三个模型一个答案",
    unit: "",
    bullets: ["都讲完了，汇总一下", "三个模型，一个答案", "免费先试，再决定"],
    shot: "disagree-rows14.png",
    caption: "画面：Perplexity 官方示例 · 2026-02-05",
    seal: "免费先试",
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
        <ShotWindow src={c.shot} caption={c.caption} fit={c.fit ?? "cover"} bg={c.bg ?? "#111"} />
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
        免费版，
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
        先试试
      </div>
      <div style={{fontFamily: FONT, fontSize: 56, color: INK, marginTop: 40, opacity: t2}}>
        下期见，继续上车
      </div>
      <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 56, opacity: t2}}>
        事实来源：perplexity.ai 帮助中心 · 2026-12-07
      </div>
    </div>
  );
};

const FEATURE_KINDS = ["howto", "models", "synthesis", "free", "plans", "worth", "summary"];

export const Perplexity13: React.FC = () => {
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
