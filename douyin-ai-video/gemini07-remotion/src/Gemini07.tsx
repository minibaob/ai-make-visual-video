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
      Gemini 全渠道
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

const ShotWindow: React.FC<{src: string; caption: string}> = ({src, caption}) => (
  <div>
    <div
      style={{
        width: 760,
        height: 430,
        borderRadius: 18,
        overflow: "hidden",
        border: "3px solid #E8DFC8",
        backgroundColor: "#111",
      }}
    >
      <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
    </div>
    <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
      {caption}
    </div>
  </div>
);

const PLAN_ROWS: [string, string][] = [
  ["周一", "定目标并预习"],
  ["周二", "听课整理笔记"],
  ["周三", "做题巩固难点"],
  ["周四", "复盘错题补漏"],
  ["周五", "拓展阅读积累"],
  ["周六", "模拟自测检验"],
  ["周日", "总结复盘休息"],
];

const ResultScene: React.FC<{local: number; scene: Scene}> = ({local, scene}) => {
  const {fps} = useVideoConfig();
  // Group-hook capsule springs in when seg03 starts; the result card is
  // fully visible from frame 0 (no entrance delay on the card itself).
  const seg03 = lines.find((l) => l.id === "seg03");
  const capStart = seg03 ? seg03.start - scene.start : 60;
  const cap = spring({frame: Math.max(0, local - capStart), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  const t2 = spring({frame: Math.max(0, local - 12), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 0, bottom: 0}}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 112,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          opacity: cap,
          transform: `translateY(${interpolate(cap, [0, 1], [-16, 0])}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: CYAN,
            color: "#0A0A0F",
            fontFamily: FONT,
            fontSize: 40,
            fontWeight: 900,
            borderRadius: 999,
            padding: "12px 34px",
            boxShadow: "0 8px 22px rgba(60,45,10,0.15)",
          }}
        >
          评论区有我的 ai 仓库共享群
        </div>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: INK}}>
          视频里的资源都在里面
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 200,
          width: 1760,
          height: 676,
          backgroundColor: CARD,
          borderRadius: 28,
          boxShadow: "0 18px 48px rgba(60,45,10,0.16)",
        }}
      >
        <div style={{position: "absolute", left: 64, top: 36, width: 860}}>
          <div
            style={{
              backgroundColor: "#1E1E24",
              borderRadius: 28,
              padding: "24px 26px 28px",
            }}
          >
            <div style={{display: "flex", justifyContent: "center", marginBottom: 18}}>
              <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#9AA0AE"}}>
                手机 · Gemini 对话（真实结果）
              </div>
            </div>
            <div style={{display: "flex", justifyContent: "flex-end", marginBottom: 16}}>
              <div
                style={{
                  maxWidth: 640,
                  backgroundColor: CYAN,
                  color: "#0A0A0F",
                  borderRadius: 18,
                  padding: "14px 22px",
                  fontFamily: FONT,
                  fontSize: 33,
                  fontWeight: 700,
                  lineHeight: 1.35,
                }}
              >
                一句话：排一份下周学习计划
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#33333B",
                borderRadius: 18,
                padding: "18px 24px",
              }}
            >
              {PLAN_ROWS.map(([d, t]) => (
                <div
                  key={d}
                  style={{
                    fontFamily: FONT,
                    fontSize: 31,
                    fontWeight: 700,
                    color: "#fff",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{color: CYAN}}>{d}：</span>
                  {t}
                </div>
              ))}
            </div>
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
              opacity: t2,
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
              opacity: t2,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            活就干完了
          </div>
          <div style={{display: "flex", marginTop: 36, opacity: t2}}>
            <Seal text="真实结果" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, opacity: t2, lineHeight: 1.5}}>
            Antigravity CLI（Gemini）
            <br />
            2026-12-02 实测
          </div>
        </div>
      </div>
    </div>
  );
};

const OVERVIEW = [
  {name: "免费档", price: "$0", p: 0, hot: false},
  {name: "Plus", price: "$4.99", p: 4.99, hot: false},
  {name: "Pro", price: "$19.99", p: 19.99, hot: true},
  {name: "Ultra", price: "$99.99起", p: 99.99, hot: false},
  {name: "Antigravity", price: "$0", p: 0, hot: false},
  {name: "AI Studio", price: "$0", p: 0, hot: false},
];

const barW = (p: number) => (p > 0 ? 80 + (700 * Math.log10(p + 1)) / Math.log10(101) : 80);

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          六个渠道，价格一次看清
        </div>
      </div>
      <div style={{position: "absolute", left: 64, top: 140, right: 64}}>
        {OVERVIEW.map((r) => (
          <div key={r.name} style={{display: "flex", alignItems: "center", marginBottom: 26, height: 68}}>
            <div style={{width: 260, fontFamily: FONT, fontSize: 38, fontWeight: 900, color: INK}}>
              {r.name}
            </div>
            <div
              style={{
                width: barW(r.p),
                height: 52,
                borderRadius: 12,
                backgroundColor: r.hot ? YELLOW : BLUE,
                border: r.hot ? `3px solid ${YELLOW_TEXT}` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 18,
                flexShrink: 0,
              }}
            >
              {r.hot && (
                <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 900, color: "#7A4A00"}}>最值</span>
              )}
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 44,
                fontWeight: 900,
                color: r.hot ? YELLOW_TEXT : BLUE,
                marginLeft: 24,
              }}
            >
              {r.price}
            </div>
            {r.name === "Ultra" && (
              <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: MUTED, marginLeft: 16}}>
                另有 $199.99 档
              </div>
            )}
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
        从零元到九十九美元起，往下细说
      </div>
    </CardShell>
  );
};

type Channel = {
  name: string;
  price: string;
  unit: string;
  bullets: string[];
  shot: string;
  caption: string;
  seal: string;
  note?: string;
};

const CHANNELS: Record<string, Channel> = {
  free: {
    name: "免费档",
    price: "$0",
    unit: "/月",
    bullets: ["Gemini 4 Hydrogen", "深度研究 · Live · Canvas", "15 GB 云存储"],
    shot: "plan-free.png",
    caption: "画面：Gemini 官方订阅页 2026-12-02",
    seal: "能上",
  },
  plus: {
    name: "Plus",
    price: "$4.99",
    unit: "/月 · 约 ¥33",
    bullets: ["Gemini 4 Hydrogen", "额度翻倍，两倍于免费档", "400 GB 云存储"],
    shot: "plan-plus.png",
    caption: "画面：Gemini 官方订阅页 2026-12-02",
    seal: "轻度",
  },
  pro: {
    name: "Pro",
    price: "$19.99",
    unit: "/月 · 约 ¥133",
    bullets: ["Gemini 4 Neon · 四倍额度", "1,000 Flow Credits", "5 TB 云存储"],
    shot: "plan-pro.png",
    caption: "画面：Gemini 官方订阅页 2026-12-02",
    seal: "最值",
  },
  ultra: {
    name: "Ultra",
    price: "$99.99起",
    unit: "/月 · 约 ¥666 起",
    bullets: ["Gemini 4 Carbon · 5x/20x 额度", "10,000–25,000 Flow Credits", "20 TB 起云存储"],
    shot: "plan-ultra.png",
    caption: "画面：Gemini 官方订阅页 2026-12-02",
    seal: "重度",
  },
  antigravity: {
    name: "Antigravity",
    price: "$0",
    unit: "/月 · 个人档",
    bullets: ["每周刷新的 agent 额度", "Tab 补全无限 · 终端 agy", "Gemini 4 Hydrogen"],
    shot: "antigravity-free.png",
    caption: "画面：Antigravity 官方定价页 2026-12-02",
    seal: "写代码",
    note: "Gemini CLI 免费档 2026-06-18 已并入 Antigravity CLI",
  },
  aistudio: {
    name: "AI Studio",
    price: "$0",
    unit: "免费层",
    bullets: ["部分模型免费输入输出", "Carbon · Neon 不在免费层", "额度按项目在后台看"],
    shot: "aistudio-free.png",
    caption: "画面：AI Studio 官方定价页 2026-12-02",
    seal: "开发者",
    note: "免费层内容可能用于改进产品",
  },
};

const ChannelScene: React.FC<{local: number; kind: string}> = ({local, kind}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  const c = CHANNELS[kind];
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          {c.name}
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>{c.price}</span>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: MUTED, marginLeft: 12}}>
            {c.unit}
          </span>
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
        <ShotWindow src={c.shot} caption={c.caption} />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text={c.seal} size={52} />
        </div>
      </div>
    </CardShell>
  );
};

const SUMMARY_ROWS = [
  {name: "免费档", price: "$0", seal: "能上"},
  {name: "Plus", price: "$4.99", seal: "轻度"},
  {name: "Pro", price: "$19.99", seal: "最值"},
  {name: "Ultra", price: "$99.99起", seal: "重度"},
  {name: "Antigravity", price: "$0", seal: "写代码"},
  {name: "AI Studio", price: "$0", seal: "开发者"},
];

const SummaryScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          六个渠道，都讲完了
        </div>
      </div>
      <div style={{position: "absolute", left: 64, top: 128, right: 64}}>
        {SUMMARY_ROWS.map((r, i) => (
          <div
            key={r.name}
            style={{
              display: "flex",
              alignItems: "center",
              height: 66,
              borderBottom: i < SUMMARY_ROWS.length - 1 ? `2px solid ${TRACK}` : "none",
            }}
          >
            <div style={{width: 420, fontFamily: FONT, fontSize: 36, fontWeight: 900, color: INK}}>
              {r.name}
            </div>
            <div style={{width: 420, fontFamily: FONT, fontSize: 36, fontWeight: 900, color: BLUE}}>
              {r.price}
              {r.name === "Ultra" && (
                <span style={{fontSize: 26, color: MUTED, fontWeight: 700}}>（另有 $199.99 档）</span>
              )}
            </div>
            <Seal text={r.seal} size={34} />
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 76,
          fontFamily: FONT,
          fontSize: 46,
          fontWeight: 900,
          color: YELLOW_TEXT,
          textAlign: "center",
        }}
      >
        天天要用，Pro 最值
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 26,
          fontFamily: FONT,
          fontSize: 26,
          color: MUTED,
          textAlign: "center",
        }}
      >
        价格：Google 官方定价页，2026-12-02 · 大陆直连用不了，订阅走境外支付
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
        资源都在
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
        ai 仓库共享群
      </div>
      <div style={{fontFamily: FONT, fontSize: 56, color: INK, marginTop: 40, opacity: t2}}>
        评论区见，进群拿资源
      </div>
      <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 56, opacity: t2}}>
        价格来源：gemini.google/subscriptions · antigravity.google/pricing · ai.google.dev · 2026-12-02
      </div>
    </div>
  );
};

const CHANNEL_KINDS = ["free", "plus", "pro", "ultra", "antigravity", "aistudio"];

export const Gemini07: React.FC = () => {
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
      {scene.kind === "overview" && <OverviewScene local={local} />}
      {CHANNEL_KINDS.includes(scene.kind) && <ChannelScene local={local} kind={scene.kind} />}
      {scene.kind === "summary" && <SummaryScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
