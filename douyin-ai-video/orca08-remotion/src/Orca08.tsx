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
      Orca 全渠道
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
              width: 860,
              height: 540,
              borderRadius: 18,
              overflow: "hidden",
              border: "3px solid #E8DFC8",
              backgroundColor: "#111",
            }}
          >
            <Img
              src={staticFile("readme-hero.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：Orca 官网 orca.dev 2026-12-02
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
            五个 AI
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
            同时开工
          </div>
          <div style={{display: "flex", marginTop: 36, opacity: t2}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, opacity: t2, lineHeight: 1.5}}>
            Orca 官网 orca.dev
            <br />
            2026-12-02 实测
          </div>
        </div>
      </div>
    </div>
  );
};

const OVERVIEW = [
  {name: "免费", value: "$0", note: "软件本身，不收钱"},
  {name: "开源", value: "MIT", note: "代码全公开"},
  {name: "星数", value: "15 万", note: "GitHub 实测 2026-12-02"},
  {name: "能跑", value: "30+", note: "CLI agent，任意都能进"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          Orca 是啥，四个数讲清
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
        一个软件，管一群 agent，往下细说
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
  note?: string;
};

const FEATURES: Record<string, Feature> = {
  free: {
    name: "免费",
    big: "$0",
    unit: "/ 软件本身",
    bullets: ["MIT 开源协议", "2026 年 3 月建仓", "GitHub 15 万星"],
    shot: "homepage-orca-dev.png",
    caption: "画面：Orca 官网 orca.dev 2026-12-02",
    seal: "能上",
    note: "免费的是软件本身，agent 订阅费照付",
  },
  isolate: {
    name: "隔离",
    big: "git 工作区",
    unit: "",
    bullets: ["每个 agent，各干各的", "改同一份代码也不打架", "一个任务，开一个工作区"],
    shot: "parallel-worktrees.jpg",
    caption: "画面：Orca 仓库官方截图 2026-12-02",
    seal: "不打架",
  },
  bots: {
    name: "派活",
    big: "Slack 里派活",
    unit: "",
    bullets: ["Slack、Linear、GitHub 里喊一声", "回来就是测过的 PR", "急事手机上直接回"],
    shot: "bots.jpg",
    caption: "画面：Orca 仓库官方截图 2026-12-02",
    seal: "派活",
  },
  remote: {
    name: "远程跑",
    big: "合上电脑也跑",
    unit: "",
    bullets: ["SSH 主机、云端虚拟机", "合上电脑，agent 照样干", "手机 App 随时看进度"],
    shot: "remote.jpg",
    caption: "画面：Orca 仓库官方截图 2026-12-02",
    seal: "不断线",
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

const DIFF_A = [
  {sign: "+", text: "登录校验写好了", good: true},
  {sign: "+", text: "边界情况都测了", good: true},
  {sign: "−", text: "多了一层多余封装", good: false},
];
const DIFF_B = [
  {sign: "+", text: "接口一次跑通", good: true},
  {sign: "−", text: "没处理空输入", good: false},
  {sign: "−", text: "注释写得太少", good: false},
];

const DiffCard: React.FC<{title: string; rows: {sign: string; text: string; good: boolean}[]}> = ({
  title,
  rows,
}) => (
  <div
    style={{
      backgroundColor: "#1E1E24",
      borderRadius: 18,
      padding: "18px 24px 20px",
      marginBottom: 20,
    }}
  >
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 900, color: CYAN, marginBottom: 10}}>
      {title}
    </div>
    {rows.map((r) => (
      <div
        key={r.text}
        style={{
          fontFamily: FONT,
          fontSize: 29,
          fontWeight: 700,
          color: r.good ? "#7EE787" : "#FF7B72",
          lineHeight: 1.5,
        }}
      >
        {r.sign} {r.text}
      </div>
    ))}
  </div>
);

const CompareScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          对比合并
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>挑最好的</span>
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {["五个结果，并排看", "挑最好的合并进主分支", "差的直接扔掉，不纠结"].map((b) => (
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
          <Seal text="挑赢家" size={52} />
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <DiffCard title="Claude Code 的版本" rows={DIFF_A} />
        <DiffCard title="Codex 的版本" rows={DIFF_B} />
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
          合并 ✓ Claude Code 的版本
        </div>
      </div>
    </CardShell>
  );
};

const AGENT_CHIPS = [
  "Claude Code",
  "Codex",
  "Cursor",
  "Gemini",
  "OpenCode",
  "Pi",
  "Grok",
  "Antigravity",
  "Copilot",
  "Kimi",
  "Qwen Code",
  "Kiro",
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
          <span style={{fontFamily: FONT, fontSize: 72, fontWeight: 900, color: BLUE}}>30+ CLI agent</span>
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
        <ShotWindow src="chat-or-terminal.jpg" caption="画面：Orca 仓库官方截图 2026-12-02" />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text="30+" size={52} />
        </div>
      </div>
    </CardShell>
  );
};

const SUMMARY_ROWS = [
  {name: "免费", value: "$0", seal: "能上"},
  {name: "开源", value: "MIT", seal: "公开"},
  {name: "并行隔离", value: "git 工作区", seal: "不打架"},
  {name: "手机 + 远程", value: "三端都有", seal: "不断线"},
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
        事实：orca.dev · github.com/stablyai/orca · 2026-12-02 · agent 各自的网络与订阅另算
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
        事实来源：orca.dev · github.com/stablyai/orca · 2026-12-02
      </div>
    </div>
  );
};

const FEATURE_KINDS = ["free", "isolate", "bots", "remote"];

export const Orca08: React.FC = () => {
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
      {FEATURE_KINDS.includes(scene.kind) && <FeatureScene local={local} kind={scene.kind} />}
      {scene.kind === "compare" && <CompareScene local={local} />}
      {scene.kind === "agents" && <AgentsScene local={local} />}
      {scene.kind === "summary" && <SummaryScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
