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
      AutoClip 全渠道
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
              backgroundColor: "#111",
            }}
          >
            <Img
              src={staticFile("cases-top.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：AutoClip 官网案例库 autoclip.tv 2026-12-07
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
            一句话，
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
            长视频变 10 条
          </div>
          <div style={{display: "flex", marginTop: 36, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, lineHeight: 1.5, transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`}}>
            官网案例库
            <br />
            2026-12-07 实测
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
        <ShotWindow src="repo-top.png" caption="GitHub 仓库 · github.com/zhouxiaoka/autoclip" />
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="readme-table.png" caption="仓库 README 实测表 · 2026-12-07" fit="contain" bg="#fff" />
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
        2.3 万星 · 7 分半出 10 条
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
        来源：github.com/zhouxiaoka/autoclip · 2026-12-07
      </div>
    </CardShell>
  );
};

const OVERVIEW = [
  {name: "免费", value: "$0", note: "软件本身免费，无订阅"},
  {name: "开源", value: "MIT", note: "代码全公开"},
  {name: "星数", value: "2.3 万", note: "2026-12-07 实测"},
  {name: "一次出", value: "10 条", note: "换平台一键重出"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          AutoClip 是啥，四个数讲清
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
        一个链接，一键出片，字幕封面文案都配好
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
    big: "贴链接就能剪",
    unit: "",
    bullets: ["贴个链接，就能开剪", "本地文件，拖进来就行", "直播回放，也能剪"],
    shot: "home2x-crop.png",
    caption: "画面：AutoClip 桌面端首页 2026-12-07",
    seal: "贴链接就行",
    fit: "contain",
  },
  highlights: {
    name: "找亮点",
    big: "高光自动挑",
    unit: "",
    bullets: ["先转写，全文它都听", "大模型，挑高光时刻", "排好名次，等你挑"],
    shot: "examples-grid.png",
    caption: "画面：仓库 Examples · 实测成片 2026-12-07",
    seal: "自动挑",
  },
  reframe: {
    name: "竖屏",
    big: "追着人裁 9:16",
    unit: "",
    bullets: ["追着说话的人裁", "竖屏九比十六", "字幕烧进去，直接发"],
    shot: "result2x-crop.png",
    caption: "画面：AutoClip 桌面端 · 成片已就绪 2026-12-07",
    seal: "直接发",
    fit: "contain",
  },
  platforms: {
    name: "平台",
    big: "抖音小红书都行",
    unit: "",
    bullets: ["抖音小红书都能发", "一次出十条，不用等", "换个平台，一键重出"],
    shot: "hero-crop.png",
    caption: "画面：AutoClip 官网 autoclip.tv 2026-12-07",
    seal: "一次 10 条",
  },
  local: {
    name: "本地跑",
    big: "视频不出门",
    unit: "",
    bullets: ["本地跑，不上传视频", "文字才上云，视频不出门", "桌面命令行，都能装"],
    shot: "local-crop.png",
    caption: "画面：仓库 README · Local-first 2026-12-07",
    seal: "本地跑",
    note: "云端分析只传文字稿，本地 Whisper+Ollama 可全程离线",
  },
  cost: {
    name: "成本",
    big: "9 分钱出 10 条",
    unit: "",
    bullets: ["一小时四十三分访谈", "七分半钟，出十条", "文本成本，九分钱"],
    shot: "readme-table.png",
    caption: "画面：仓库 README 实测表 2026-12-07",
    seal: "9 分钱",
    fit: "contain",
    bg: "#fff",
    note: "文本模型成本（qwen-plus 计价），不含云端转写",
  },
  summary: {
    name: "汇总",
    big: "一句话变十条",
    unit: "",
    bullets: ["都讲完了，汇总一下", "免费开源，不用订阅", "一句话，长视频变十条"],
    shot: "cases-top.png",
    caption: "画面：AutoClip 官网案例库 2026-12-07",
    seal: "免费开源",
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
        免费开源，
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
        事实来源：github.com/zhouxiaoka/autoclip · autoclip.tv · 2026-12-07
      </div>
    </div>
  );
};

const FEATURE_KINDS = ["howto", "highlights", "reframe", "platforms", "local", "cost", "summary"];

export const Autoclip12: React.FC = () => {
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
