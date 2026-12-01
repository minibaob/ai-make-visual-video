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
      MuseLink 本地执行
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

const HookScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const t1 = spring({frame: local, fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  const t2 = spring({frame: Math.max(0, local - 12), fps, config: {damping: 100, stiffness: 140, mass: 0.6}});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 0, bottom: 0, textAlign: "center"}}>
      <div style={{marginTop: 168, display: "flex", justifyContent: "center", opacity: t1}}>
        <div
          style={{
            backgroundColor: CYAN,
            color: "#0A0A0F",
            fontFamily: FONT,
            fontSize: 44,
            fontWeight: 900,
            borderRadius: 999,
            padding: "14px 36px",
            boxShadow: "0 8px 22px rgba(60,45,10,0.15)",
          }}
        >
          评论区有我的 ai 仓库共享群
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 118,
          fontWeight: 900,
          color: INK,
          lineHeight: 1.15,
          marginTop: 44,
          opacity: t1,
          transform: `translateY(${interpolate(t1, [0, 1], [40, 0])}px)`,
        }}
      >
        别再复制粘贴代码了！
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 92,
          fontWeight: 900,
          color: YELLOW_TEXT,
          lineHeight: 1.2,
          marginTop: 16,
          opacity: t2,
          transform: `translateY(${interpolate(t2, [0, 1], [40, 0])}px)`,
        }}
      >
        Muse 接进本地就能自己干
      </div>
      <div style={{fontFamily: FONT, fontSize: 50, color: INK, marginTop: 40, opacity: t2}}>
        视频里的资源都在里面
      </div>
      <div style={{display: "flex", justifyContent: "center", gap: 26, marginTop: 52, opacity: t2}}>
        {["开源连接器", "本地自动执行", "v0.3.1"].map((c) => (
          <div
            key={c}
            style={{
              backgroundColor: CARD,
              border: "2px solid #E8DFC8",
              borderRadius: 16,
              padding: "16px 30px",
              fontFamily: FONT,
              fontSize: 38,
              fontWeight: 900,
              color: INK,
              boxShadow: "0 8px 22px rgba(60,45,10,0.12)",
            }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
};

const IntroScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 96, fontWeight: 900, color: INK, lineHeight: 1.05}}>
          MuseLink
        </div>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: MUTED, marginTop: 12}}>
          v0.3.1 · TAURI 2 · MIT 开源
        </div>
        <div style={{display: "flex", gap: 16, marginTop: 22}}>
          {["Windows", "macOS", "Linux"].map((c) => (
            <div
              key={c}
              style={{
                backgroundColor: "#EEF4FA",
                border: `2px solid ${BLUE}`,
                borderRadius: 12,
                padding: "8px 20px",
                fontFamily: FONT,
                fontSize: 32,
                fontWeight: 900,
                color: BLUE,
              }}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{height: 2, backgroundColor: TRACK, marginTop: 26, marginBottom: 22}} />
        {["把 Muse 接进本地工作区", "直连本地环境", "自动调度工具与文件"].map((b) => (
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
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="overview.png" caption="画面：MuseLink 官方仓库截图" />
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 36,
          display: "flex",
          gap: 18,
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "#F1EDE0",
            borderRadius: 14,
            padding: "14px 22px",
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 700,
            color: MUTED,
          }}
        >
          BEFORE 网页聊天：手动复制粘贴 · 局限浏览器
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: FONT,
            fontSize: 40,
            fontWeight: 900,
            color: YELLOW_TEXT,
          }}
        >
          →
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFF6D6",
            border: `2px solid ${YELLOW}`,
            borderRadius: 14,
            padding: "14px 22px",
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 900,
            color: INK,
          }}
        >
          AFTER 本地自动执行：直连本地 · 自动调度
        </div>
      </div>
    </CardShell>
  );
};

const QuoteScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 44, width: 780}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          场景 1 · 出差找报价单
        </div>
        <div
          style={{
            marginTop: 28,
            width: 700,
            backgroundColor: "#1E1E24",
            borderRadius: 28,
            padding: "28px 26px",
          }}
        >
          <div style={{display: "flex", justifyContent: "center", marginBottom: 20}}>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#9AA0AE"}}>
              手机 · Muse 对话（演示）
            </div>
          </div>
          <div style={{display: "flex", justifyContent: "flex-end", marginBottom: 18}}>
            <div
              style={{
                maxWidth: 560,
                backgroundColor: CYAN,
                color: "#0A0A0F",
                borderRadius: 18,
                padding: "16px 22px",
                fontFamily: FONT,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              帮我在办公室电脑上找一下“报价单”
            </div>
          </div>
          <div style={{display: "flex", justifyContent: "flex-start"}}>
            <div
              style={{
                maxWidth: 560,
                backgroundColor: "#33333B",
                color: "#fff",
                borderRadius: 18,
                padding: "16px 22px",
                fontFamily: FONT,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              找到了，1 分钟搞定
            </div>
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: "#9AA0AE", textAlign: "center", marginTop: 22}}>
            演示说法，非包票
          </div>
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <div
          style={{
            backgroundColor: "#FFF6D6",
            border: `2px solid ${YELLOW}`,
            borderRadius: 18,
            padding: "24px 30px",
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 900, color: INK}}>报价单（演示）</div>
          {[
            ["基础服务", "5 万"],
            ["定制开发", "8 万"],
            ["年度维护", "2 万"],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: `2px solid ${TRACK}`,
                padding: "18px 4px",
              }}
            >
              <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 700, color: INK}}>{k}</span>
              <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 900, color: BLUE}}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{display: "flex", justifyContent: "center", marginTop: 26}}>
          <Seal text="演示" size={48} />
        </div>
        <div
          style={{
            marginTop: 24,
            textAlign: "center",
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 700,
            color: MUTED,
          }}
        >
          演示里还直接发给了客户
        </div>
      </div>
    </CardShell>
  );
};

const PptScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  const steps = ["读项目", "写大纲", "出设计", "生成 PPT", "传到电脑"];
  const outline = ["封面", "是什么", "核心功能", "怎么用", "安全边界", "下载安装", "源码构建", "收尾"];
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 36, right: 64}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>
          场景 2 · 一句话让主力机做 PPT
        </div>
        <div style={{display: "flex", alignItems: "center", gap: 12, marginTop: 22}}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div
                style={{
                  backgroundColor: "#EEF4FA",
                  border: `2px solid ${BLUE}`,
                  borderRadius: 12,
                  padding: "12px 22px",
                  fontFamily: FONT,
                  fontSize: 32,
                  fontWeight: 900,
                  color: BLUE,
                }}
              >
                {s}
              </div>
              {i < steps.length - 1 && (
                <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, color: YELLOW_TEXT}}>→</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{position: "absolute", left: 64, top: 250, width: 830}}>
        <div
          style={{
            backgroundColor: "#FFF6D6",
            border: `2px solid ${YELLOW}`,
            borderRadius: 18,
            padding: "22px 28px",
          }}
        >
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: INK, marginBottom: 14}}>
            8 页大纲
          </div>
          <div style={{display: "flex", gap: 40}}>
            {[0, 1].map((col) => (
              <div key={col} style={{flex: 1}}>
                {outline.slice(col * 4, col * 4 + 4).map((o, i) => (
                  <div
                    key={o}
                    style={{
                      fontFamily: FONT,
                      fontSize: 32,
                      fontWeight: 700,
                      color: INK,
                      lineHeight: 1.5,
                    }}
                  >
                    {col * 4 + i + 1}. {o}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 250, width: 760}}>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: INK, marginBottom: 16}}>
          三个设计方向
        </div>
        {[
          {n: "深色终端", sel: true},
          {n: "白底瑞士大字报", sel: false},
          {n: "暖纸书衣", sel: false},
        ].map((d) => (
          <div
            key={d.n}
            style={{
              backgroundColor: d.sel ? "#FFF6D6" : CARD,
              border: d.sel ? `3px solid ${YELLOW}` : "2px solid #E8DFC8",
              borderRadius: 14,
              padding: "14px 22px",
              fontFamily: FONT,
              fontSize: 34,
              fontWeight: 900,
              color: INK,
              marginBottom: 12,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{d.n}</span>
            {d.sel && <span style={{color: RED}}>✓ 已选</span>}
          </div>
        ))}
        <div style={{fontFamily: FONT, fontSize: 28, color: MUTED, marginTop: 8}}>
          成品 MuseLink-介绍.pptx · 8 页 · 16:9 · 已存桌面（演示）
        </div>
      </div>
    </CardShell>
  );
};

const DeployScene: React.FC<{local: number}> = ({local}) => {
  const {fps} = useVideoConfig();
  const enter = spring({frame: local, fps, config: {damping: 100, stiffness: 160, mass: 0.6}});
  const steps = [
    ["①", "下载连接器", "在电脑上装好 Muse 连接器"],
    ["②", "不懂就问 AI", "看不懂的地方直接问 AI"],
    ["③", "仓库拿安装包", "Releases 取 v0.3.1 安装包"],
  ];
  return (
    <CardShell opacity={enter} dy={interpolate(enter, [0, 1], [44, 0])}>
      <div style={{position: "absolute", left: 64, top: 40, width: 830}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK}}>部署：三步拿走</div>
        {steps.map(([n, t, d]) => (
          <div key={t} style={{display: "flex", marginTop: 24, alignItems: "flex-start"}}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                backgroundColor: BLUE,
                color: "#fff",
                fontFamily: FONT,
                fontSize: 34,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {n}
            </div>
            <div style={{marginLeft: 20}}>
              <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: INK}}>{t}</div>
              <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: MUTED, marginTop: 4}}>{d}</div>
            </div>
          </div>
        ))}
        <div
          style={{
            marginTop: 28,
            backgroundColor: "#FFF6D6",
            border: `2px solid ${YELLOW}`,
            borderRadius: 14,
            padding: "14px 22px",
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 900,
            color: INK,
            textAlign: "center",
          }}
        >
          PROMPTS 提示词合集 · TOOLS 工具教程都在仓库里
        </div>
      </div>
      <div style={{position: "absolute", left: 960, top: 44, width: 760}}>
        <ShotWindow src="file-access.png" caption="画面：MuseLink 官方仓库截图" />
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 30,
          backgroundColor: "#FDECEA",
          border: `3px solid ${RED}`,
          borderRadius: 14,
          padding: "16px 24px",
          fontFamily: FONT,
          fontSize: 32,
          fontWeight: 900,
          color: RED,
          textAlign: "center",
        }}
      >
        安全边界：只给指定文件夹，别全盘授权 · 公网暴露有风险，想好再开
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
        演示来自 Eyiyyds 参考视频 2026-11-28 · 画面：MuseLink 官方仓库截图
      </div>
    </div>
  );
};

export const MuseLink06: React.FC = () => {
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
      {scene.kind === "hook" && <HookScene local={local} />}
      {scene.kind === "intro" && <IntroScene local={local} />}
      {scene.kind === "quote" && <QuoteScene local={local} />}
      {scene.kind === "ppt" && <PptScene local={local} />}
      {scene.kind === "deploy" && <DeployScene local={local} />}
      {scene.kind === "ending" && <EndingScene local={local} />}
      {active && <Subtitle text={active.text} />}
    </AbsoluteFill>
  );
};
