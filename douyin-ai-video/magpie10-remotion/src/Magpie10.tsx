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
      Magpie 全渠道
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
              src={staticFile("homepage-usemagpie.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：Magpie 官网 usemagpie.ai 2026-12-04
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
            一个网关，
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
            套餐随便用
          </div>
          <div style={{display: "flex", marginTop: 36}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, lineHeight: 1.5}}>
            Magpie 官网 usemagpie.ai
            <br />
            2026-12-04 实测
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
        <ShotWindow src="repo-top.png" caption="GitHub 仓库页 · Star 45.6k" />
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow
          src="readme-architecture.png"
          caption="README 池化示意图 · fail-over 自动切"
          fit="contain"
        />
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
        4.6 万星 · 用完自动切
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
        来源：github.com/yetone/magpie · 2026-12-04
      </div>
    </CardShell>
  );
};

const OVERVIEW = [
  {name: "免费", value: "$0", note: "软件本身，不收钱"},
  {name: "开源", value: "MIT", note: "代码全公开"},
  {name: "星数", value: "4.6 万", note: "GitHub 实测 2026-12-04"},
  {name: "能跑", value: "12+", note: "agent，任意都能进"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          Magpie 是啥，四个数讲清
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
        一个网关，套餐随便用，往下细说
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
  free: {
    name: "免费",
    big: "$0",
    unit: "/ 软件本身",
    bullets: ["MIT 开源协议", "2026 年 9 月上线", "一个月涨约 1.7 万星"],
    shot: "homepage-usemagpie.png",
    caption: "画面：Magpie 官网 usemagpie.ai 2026-12-04",
    seal: "能上",
    note: "免费的是软件本身，各家订阅费照付",
  },
  pool: {
    name: "池化",
    big: "套餐放一处",
    unit: "",
    bullets: ["Claude / ChatGPT / Copilot", "Kimi / GLM / DeepSeek", "接一次，哪个 agent 都能用"],
    shot: "readme-architecture.png",
    caption: "画面：仓库 README 池化示意图 2026-12-04",
    seal: "放一处",
    fit: "contain",
  },
  install: {
    name: "安装",
    big: "一键装",
    unit: "",
    bullets: ["一键装，装完就能接", "Mac、Windows、Linux、Docker", "装完打开，把 Key 接进去"],
    shot: "homepage-usemagpie.png",
    caption: "画面：Magpie 官网下载页 2026-12-04",
    seal: "一键装",
    code: "curl -fsSL usemagpie.ai/install.sh | sh",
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

const SwitchScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          切换
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>用完自动切</span>
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {["额度用完，自动切下一个账号", "换模型接着跑", "不用手动换，不用停下来"].map((b) => (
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
        <div style={{display: "flex", marginTop: 34}}>
          <Seal text="不断线" size={52} />
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <div
          style={{
            backgroundColor: "#1E1E24",
            borderRadius: 18,
            padding: "18px 24px 20px",
            marginBottom: 20,
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 900, color: CYAN, marginBottom: 10}}>
            Claude 额度
          </div>
          <div style={{fontFamily: FONT, fontSize: 29, fontWeight: 700, color: "#FF7B72", lineHeight: 1.5}}>
            − 额度用完
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 900,
            color: INK,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          ↓ 自动切下一个
        </div>
        <div
          style={{
            backgroundColor: "#1E1E24",
            borderRadius: 18,
            padding: "18px 24px 20px",
            marginBottom: 20,
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 900, color: CYAN, marginBottom: 10}}>
            Kimi 额度
          </div>
          <div style={{fontFamily: FONT, fontSize: 29, fontWeight: 700, color: "#7EE787", lineHeight: 1.5}}>
            + 自动切入，接着跑
          </div>
        </div>
        <div
          style={{
            backgroundColor: YELLOW,
            borderRadius: 999,
            padding: "12px 26px",
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 900,
            color: "#11141F",
            textAlign: "center",
          }}
        >
          接着跑 ✓ 不断线
        </div>
      </div>
    </CardShell>
  );
};

const AGENT_CHIPS = [
  "Claude Code",
  "Codex",
  "Gemini CLI",
  "OpenCode",
  "Goose",
  "Pi",
  "Cursor CLI",
  "Copilot CLI",
  "VS Code",
  "Crush",
  "Hermes",
  "Devin",
];

const AgentsScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          谁都能跑
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>12+ agent</span>
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        <div style={{display: "flex", flexWrap: "wrap", gap: 14}}>
          {AGENT_CHIPS.map((a) => (
            <div
              key={a}
              style={{
                backgroundColor: "#1E1E24",
                color: "#fff",
                borderRadius: 999,
                padding: "10px 24px",
                fontFamily: FONT,
                fontSize: 32,
                fontWeight: 900,
              }}
            >
              {a}
            </div>
          ))}
          <div
            style={{
              backgroundColor: YELLOW,
              color: "#11141F",
              borderRadius: 999,
              padding: "10px 24px",
              fontFamily: FONT,
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            + 任意 CLI agent
          </div>
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow
          src="readme-agents.png"
          caption="画面：仓库 README 支持的 agent 列表 2026-12-04"
          fit="contain"
        />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text="12+" size={52} />
        </div>
      </div>
    </CardShell>
  );
};

const GatewayScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          网关
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 64, fontWeight: 900, color: BLUE}}>127.0.0.1:3425</span>
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {["OpenAI、Anthropic、Gemini 三种协议", "流量本地转发，不经过别人手", "请求先到网关，再转给模型商"].map((b) => (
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
        <div style={{display: "flex", marginTop: 34}}>
          <Seal text="本地跑" size={52} />
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <div
          style={{
            backgroundColor: "#1E1E24",
            borderRadius: 18,
            padding: "18px 24px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 14,
            }}
          >
            <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FF5F57"}} />
            <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FEBC2E"}} />
            <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#28C840"}} />
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 900, color: "#8A8A93", marginLeft: 10}}>
              终端 · README 实拍
            </div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: "#7EE787", lineHeight: 1.7, whiteSpace: "nowrap"}}>
            $ export OPENAI_BASE_URL=http://127.0.0.1:3425/v1
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: "#7EE787", lineHeight: 1.7, whiteSpace: "nowrap"}}>
            $ export ANTHROPIC_BASE_URL=http://127.0.0.1:3425
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: "#7EE787", lineHeight: 1.7, whiteSpace: "nowrap"}}>
            $ export GOOGLE_GEMINI_BASE_URL=http://127.0.0.1:3425
          </div>
          <div
            style={{
              marginTop: 16,
              borderTop: "2px solid #33333D",
              paddingTop: 14,
            }}
          >
            <Img
              src={staticFile("readme-export.png")}
              style={{width: "100%", borderRadius: 8}}
            />
          </div>
        </div>
        <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
          画面：仓库 README 终端命令 2026-12-04
        </div>
      </div>
    </CardShell>
  );
};

const SUMMARY_ROWS = [
  {name: "免费", value: "$0", seal: "能上"},
  {name: "开源", value: "MIT", seal: "公开"},
  {name: "套餐池化", value: "各家放一处", seal: "放一处"},
  {name: "用完自动切", value: "接着跑", seal: "不断线"},
];

const SummaryScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          都讲完了，汇总一下
        </div>
      </div>
      <div style={{position: "absolute", left: 64, top: 128, right: 64}}>
        {SUMMARY_ROWS.map((r, i) => (
          <div
            key={r.name}
            style={{
              display: "flex",
              alignItems: "center",
              height: 96,
              borderBottom: i < SUMMARY_ROWS.length - 1 ? `2px solid ${TRACK}` : "none",
            }}
          >
            <div style={{width: 420, fontFamily: FONT, fontSize: 36, fontWeight: 900, color: INK}}>
              {r.name}
            </div>
            <div style={{width: 420, fontFamily: FONT, fontSize: 36, fontWeight: 900, color: BLUE}}>
              {r.value}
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
        不用换模型，换个管法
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
        事实：usemagpie.ai · github.com/yetone/magpie · 2026-12-04 · 各家订阅与网络另算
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
        下期见
      </div>
      <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 56, opacity: t2}}>
        事实来源：usemagpie.ai · github.com/yetone/magpie · 2026-12-04
      </div>
    </div>
  );
};

const FEATURE_KINDS = ["free", "pool", "install"];

export const Magpie10: React.FC = () => {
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
      {scene.kind === "switch" && <SwitchScene local={local} />}
      {scene.kind === "agents" && <AgentsScene local={local} />}
      {scene.kind === "gateway" && <GatewayScene local={local} />}
      {scene.kind === "summary" && <SummaryScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
