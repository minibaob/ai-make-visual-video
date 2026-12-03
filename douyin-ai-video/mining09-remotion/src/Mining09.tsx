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
const GREEN = "#2E7D32";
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
      采矿资讯站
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
              src={staticFile("home.png")}
              style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "top"}}
            />
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: MUTED, textAlign: "center", marginTop: 14}}>
            画面：智能采矿资讯站首页 2026-12-02
          </div>
        </div>
        <div style={{position: "absolute", left: 990, top: 44, width: 700}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 88,
              fontWeight: 900,
              color: INK,
              lineHeight: 1.15,
              opacity: t2,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            打开就是
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 88,
              fontWeight: 900,
              color: YELLOW_TEXT,
              lineHeight: 1.15,
              opacity: t2,
              transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
            }}
          >
            今天的采矿圈
          </div>
          <div style={{display: "flex", marginTop: 36, opacity: t2}}>
            <Seal text="真实截图" size={52} />
          </div>
          <div style={{fontFamily: FONT, fontSize: 30, color: MUTED, marginTop: 28, opacity: t2, lineHeight: 1.5}}>
            智能采矿资讯站
            <br />
            2026-12-02 实测
          </div>
        </div>
      </div>
    </div>
  );
};

const OVERVIEW = [
  {name: "页面", value: "5 个", note: "首页 / 图谱 / 动态 / 趋势 / 来源"},
  {name: "更新", value: "每天 08:00", note: "只取过去 24 小时的新消息"},
  {name: "今日", value: "4 条要点", note: "2026-12-02 实测，不够就只显示有的"},
  {name: "价格", value: "免费", note: "打开就能看，不用登录"},
];

const OverviewScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          这个站有啥，四个数讲清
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
                width: 380,
                fontFamily: FONT,
                fontSize: 56,
                fontWeight: 900,
                color: BLUE,
              }}
            >
              {r.value}
            </div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: MUTED}}>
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
        一个站，盯住整个行业
      </div>
    </CardShell>
  );
};

type CardSceneProps = {
  title: string;
  big: string;
  unit?: string;
  bullets: {text: string; color?: string}[];
  shot: string;
  caption: string;
  seal: string;
  note?: string;
  chips?: string[];
  controls?: {label: string; value: string}[];
};

const CardScene: React.FC<{local: number} & CardSceneProps> = ({
  local,
  title,
  big,
  unit,
  bullets,
  shot,
  caption,
  seal,
  note,
  chips,
  controls,
}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          {title}
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 68, fontWeight: 900, color: BLUE}}>{big}</span>
          {unit && (
            <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: MUTED, marginLeft: 12}}>
              {unit}
            </span>
          )}
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {bullets.map((b) => (
          <div
            key={b.text}
            style={{
              fontFamily: FONT,
              fontSize: 35,
              fontWeight: 700,
              color: b.color ?? INK,
              lineHeight: 1.3,
              marginBottom: 12,
              display: "flex",
            }}
          >
            <span style={{color: YELLOW_TEXT, marginRight: 14}}>▸</span>
            <span>{b.text}</span>
          </div>
        ))}
        {chips && (
          <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18}}>
            {chips.map((c) => (
              <div
                key={c}
                style={{
                  backgroundColor: "#1E1E24",
                  color: "#fff",
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontFamily: FONT,
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                {c}
              </div>
            ))}
          </div>
        )}
        {controls && (
          <div style={{display: "flex", flexDirection: "column", gap: 14, marginTop: 18}}>
            {controls.map((c) => (
              <div key={c.label} style={{display: "flex", alignItems: "center", gap: 14}}>
                <div
                  style={{
                    backgroundColor: "#1E1E24",
                    color: "#fff",
                    borderRadius: 999,
                    padding: "10px 22px",
                    fontFamily: FONT,
                    fontSize: 30,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {c.label} ▾
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 30,
                    fontWeight: 700,
                    color: INK,
                    lineHeight: 1.3,
                  }}
                >
                  {c.value}
                </div>
              </div>
            ))}
          </div>
        )}
        {note && (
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
            {note}
          </div>
        )}
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src={shot} caption={caption} />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text={seal} size={52} />
        </div>
      </div>
    </CardShell>
  );
};

const TECH_ZONES = [
  {name: "01 智能采掘", status: "试点", color: BLUE},
  {name: "02 无人运输", status: "试点", color: BLUE},
  {name: "03 透明地质", status: "试点", color: BLUE},
  {name: "04 巡检预警", status: "试点", color: BLUE},
  {name: "05 智能洗选", status: "待核", color: MUTED},
];

const TechScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          技术图谱
        </div>
        <div style={{marginTop: 10, display: "flex", alignItems: "baseline"}}>
          <span style={{fontFamily: FONT, fontSize: 68, fontWeight: 900, color: BLUE}}>5 个分区</span>
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 22, marginBottom: 22}} />
        {TECH_ZONES.map((z) => (
          <div
            key={z.name}
            style={{
              display: "flex",
              alignItems: "center",
              height: 76,
              borderBottom: `2px solid ${TRACK}`,
            }}
          >
            <div style={{width: 480, fontFamily: FONT, fontSize: 36, fontWeight: 900, color: INK}}>
              {z.name}
            </div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, color: z.color}}>
              {z.status}
            </div>
          </div>
        ))}
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="tech.png" caption="画面：技术图谱 /tech 2026-12-02" />
        <div style={{display: "flex", justifyContent: "center", marginTop: 34}}>
          <Seal text="5 个分区" size={52} />
        </div>
      </div>
    </CardShell>
  );
};

const SUMMARY_ROWS = [
  {name: "每天 08:00 更新", value: "自动", seal: "每天"},
  {name: "今日 4 条要点", value: "一眼看完", seal: "要点"},
  {name: "绿黄红验证", value: "哪条能信", seal: "能信"},
  {name: "资料来源 16 个", value: "打不开也写出来", seal: "诚实"},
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
        不用一个个站去翻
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
        事实：app-g5rcgf9mnapt.miaoda.online · 2026-12-02 实测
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
        事实来源：app-g5rcgf9mnapt.miaoda.online · 2026-12-04 档期
      </div>
    </div>
  );
};

const CARD_SCENES: Record<string, Omit<CardSceneProps, "local">> = {
  points: {
    title: "今日要点",
    big: "4 条 · 12-02",
    bullets: [
      {text: "每条都有发生啥和观点"},
      {text: "还写对采矿意味着啥"},
      {text: "示例：山西三大智能监测"},
    ],
    note: "2026-12-02 10:05 · 绿-已验证 · 首源应急管理部官网",
    shot: "news.png",
    caption: "画面：行业动态 /news 2026-12-02",
    seal: "一眼看完",
  },
  filter: {
    title: "筛选",
    big: "按日期和状态",
    bullets: [{text: "点一下，相关条目就出来"}],
    controls: [
      {label: "日期", value: "想看哪天，点哪天"},
      {label: "验证状态", value: "绿 黄 红 灰 都能筛"},
      {label: "站内搜索", value: "输关键词，实时出结果"},
    ],
    shot: "home-filter.png",
    caption: "画面：行业动态 /news 筛选栏 2026-12-02",
    seal: "想看哪天点哪天",
  },
  graph: {
    title: "验证网状图",
    big: "绿黄红",
    bullets: [
      {text: "绿 = 两个源证实", color: GREEN},
      {text: "黄 = 只有一个来源", color: YELLOW_TEXT},
      {text: "红 = 冲突或打不开", color: RED},
    ],
    shot: "graph-zoom.png",
    caption: "画面：验证网状图（放大裁切）2026-12-02",
    seal: "哪条能信",
  },
  trends: {
    title: "趋势研判",
    big: "3 条预测",
    bullets: [
      {text: "技术成熟度 / 政策与标准 / 设备与成本"},
      {text: "每条都有依据和落空条件"},
      {text: "不写未来一定会怎样"},
    ],
    shot: "trends.png",
    caption: "画面：趋势研判 /trends 2026-12-02",
    seal: "3 条预测",
  },
  sources: {
    title: "资料来源",
    big: "16 个",
    bullets: [
      {text: "15 个能打开"},
      {text: "1 个打不开也写出来"},
      {text: "卡特彼勒官网 403，未拿到"},
    ],
    shot: "sources.png",
    caption: "画面：资料来源 /sources 2026-12-02",
    seal: "诚实",
  },
};

export const Mining09: React.FC = () => {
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
      {CARD_SCENES[scene.kind] && (
        <CardScene local={local} {...CARD_SCENES[scene.kind]} />
      )}
      {scene.kind === "tech" && <TechScene local={local} />}
      {scene.kind === "summary" && <SummaryScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
