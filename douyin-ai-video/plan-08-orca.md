# 抖音 AI 视频 08 号计划：Orca 上车全渠道合集（横版长版）

> 账号：小影数学（07050908kkk），AI 工具“能上车的全渠道合集”系列第 6 期（ep08）。
> 格式：横版 1920×1080，约 115 秒，Remotion 动画信息图 + 真实素材混入（合集例外规则）。
> 状态：**成片已做完并验完（2026-12-02），未发布**。明天 2026-12-03 发布，等用户批了标题文案再发。
> 终验：混音版 111.9 秒，1920×1080，h264+aac（6.16MB）；静音版同规格（4.3MB）；ASR 35 句全对上顺序（tiny 模型同音字/英文误听是模型局限，如 Orca→Oka、agent→A镇）；10 场抽帧全验过，卡片、字幕、截图窗、印章无出画；第 1 帧已验是结果画面（官网 hero 截图完整可见，大标题 0.4 秒后弹入，同 07 期做法）；音频平均 -22.4 dB、峰值 -3.7 dBFS，无静音断档；封面 1920×1080 已做并验过。未核实：音频未在手机上听过（ASR 校验通过，同之前各期）；最新版本号没写进视频（每天发版）。
> 钩子（照 07 期定下的改法）：**前 3 秒先放结果画面**——第 1 帧即 Orca 官网真实截图（五个 agent 并行干活的界面），再倒回来讲怎么上车。开场顺序：结果画面 → 群钩子 → 总览 → 免费 → 隔离 → 对比合并 → 支持的 agent → 派活 → 远程 → 汇总 → 收尾。

## 事实（已核实，2026-12-02 查官方页；来源见下表）

| 事实 | 内容 | verdict |
|---|---|---|
| 是什么 | Orca，Stably AI（YC 扶持）的开源桌面软件，自称 ADE（Agent Development Environment，智能体开发环境） | 管一群 agent |
| 价格 | 软件本身 $0，免费开源 MIT 协议；不提供模型，用你自己的订阅，token 钱照付 | 免费 |
| 星数 | GitHub 150,484 星、9,663 fork（2026-12-02 GitHub API 实测）；2026-03-17 建仓，1,043 个 release，几乎每天发版 | 15 万星 |
| 核心玩法 | 一句话同时扇给多个 AI 编程助手，每个待在独立的 git 工作区（worktree）里各干各的，互不干扰；跑完并排看 diff，挑最好的合并进主分支 | 并行隔离 |
| 支持的 agent | 30 多个已列名 + 任意 CLI agent：Claude Code、Codex、Grok、Cursor、GitHub Copilot、Muse、DeepSeek Harness、ZCode、OpenCode、MiMo Code、Amp、OpenClaude、Antigravity、Pi、oh-my-pi、Hermes Agent、Devin、Goose、Auggie、Cline、CodeBuddy、Codebuff、Droid、Kilocode、Kimi、Kiro、Mistral Vibe、Qwen Code、Rovo Dev…… | 30+ |
| 派活 | Orca Bots：Slack、Linear、GitHub 里喊一声去修 bug，回来就是测过的 PR；手机上能直接回 | 派活 |
| 远程 | SSH 主机、云端虚拟机都能跑；合上电脑 agent 照样干活 | 不断线 |
| 手机端 | iOS App Store、Google Play、Android APK 都有，出门也能盯进度、回消息 | 手机能盯 |
| 平台 | 桌面 macOS / Windows / Linux；Mac 可走 Homebrew（`brew install --cask stablyai/orca/orca`） | 三端 |
| 官网 | orca.dev（原 onorca.dev，现 307 跳转到 orca.dev）；首页口号 "Ship 100x with the agent IDE" | 官网 |

- **不讲的**：具体版本号（每天发版，写了就过期）；各家 agent 的订阅价（本期不展开，只说一句“订阅的钱照付”）；企业版（官网有 Enterprise 页，无公开价，不展开）。
- **提醒**：Orca 不是模型，也不是给零代码用户做的——官方文档口径是给会看 diff、自己管提交的开发者用的。视频里不承诺“不用懂代码”。
- 大陆注意：Orca 本身是本地软件，但 Claude Code、Codex 这些 agent 各自的网络与订阅另算，视频只在汇总来源行提一句，不展开绕过方法。

## 核实来源清单（2026-12-02 核实）

| 来源 | URL | 核实内容 |
|---|---|---|
| GitHub 仓库页 | https://github.com/stablyai/orca | Stars 150,484 / Forks 9,663 / MIT / TypeScript / 创建 2026-03-17 / 1,043 releases；README 全文（功能、支持的 agent 名单、安装方式） |
| GitHub API | https://api.github.com/repos/stablyai/orca | stargazers_count 150484、forks_count 9663、license MIT、homepage orca.dev、pushed_at 2026-12-02 |
| Orca 官网首页 | https://orca.dev/（原 https://www.onorca.dev/ 307 跳转） | 标题 "Orca — The agent development environment"、口号 "Ship 100x with the agent IDE"、"Run Claude Code, Codex, and any other coding agent in parallel, each in its own worktree"、头栏星数 150.3k、Backed by Y Combinator；当天截图 homepage-orca-dev.png |
| 仓库 README 官方截图 | https://raw.githubusercontent.com/stablyai/orca/main/docs/assets/readme-hero.jpg 等 | readme-hero.jpg（1998×1250）、parallel-worktrees / bots / chat-or-terminal / remote / orca-cli 各 poster（960×600） |
| GitHub 仓库页截图 | https://github.com/stablyai/orca（microlink 当天截） | repo-github.png（2560×1600）：Star 150k、Fork 9.7k、MIT license、27,342 Commits |

## 用户定的钩子（原样放进视频）

- 开头就说：**“评论区有我的 ai 仓库共享群，视频里的资源都在里面”**（S03+S04）。
- 结尾再钩一次进群拿资源。群名就是 ai 仓库共享群，在评论区。**不编群号、二维码、进群链接。**

## 风格（照抄 07 期）

- 全程不露脸；米白暖纸底 #F6EEDC 配深色终端卡，大字标题，底部大号白色描边字幕 48px。
- 每段一枚红字印章 verdict（旋转 -5°）。
- 真实素材（合集规则必须混入）：官网首页当天截图 + 仓库 README 官方截图放各场景右侧证据窗，配来源行；开场结果画面是官网真实截图。
- 10 场：结果钩子 → 总览 → 免费 → 隔离 → 对比合并 → 支持的 agent → 派活 → 远程 → 汇总 → 收尾。

## 口播文案（35 句，每句 ≤18 字，口语化）

| 段 | 文案 | 字数 | 场景 |
|---|---|---|---|
| S01 | 一句话，五个 AI 同时开工 | 13 | 1 结果 |
| S02 | 这就是 Orca 干的活 | 10 | 1 结果 |
| S03 | 评论区有我的 ai 仓库共享群 | 13 | 1 结果 |
| S04 | 视频里的资源都在里面 | 11 | 1 结果 |
| S05 | 一个软件，管一群 agent | 12 | 1 结果 |
| S06 | 先看全景，Orca 是啥 | 10 | 2 总览 |
| S07 | 免费开源，十五万星 | 10 | 2 总览 |
| S08 | 软件本身，零元免费 | 10 | 3 免费 |
| S09 | 开源 MIT，随便看代码 | 11 | 3 免费 |
| S10 | 三月建仓，十五万星 | 10 | 3 免费 |
| S11 | 每天发版，还在长 | 9 | 3 免费 |
| S12 | 一个任务，开一个工作区 | 12 | 4 隔离 |
| S13 | 每个 agent，各干各的 | 10 | 4 隔离 |
| S14 | 改同一份代码，也不打架 | 12 | 4 隔离 |
| S15 | 隔离是真的 git 工作区 | 12 | 4 隔离 |
| S16 | 跑完并排看结果 | 8 | 5 对比合并 |
| S17 | 挑最好的，合并进来 | 10 | 5 对比合并 |
| S18 | 差的那个，直接扔掉 | 10 | 5 对比合并 |
| S19 | 谁都能跑，不挑 agent | 11 | 6 agent |
| S20 | Claude Code，Codex 都行 | 13 | 6 agent |
| S21 | Cursor，Gemini 也能进 | 13 | 6 agent |
| S22 | 三十多个，任意 CLI 都行 | 12 | 6 agent |
| S23 | 还能派活，不用守着 | 10 | 7 派活 |
| S24 | 群里喊一声去修 bug | 10 | 7 派活 |
| S25 | 回来就是测过的 PR | 10 | 7 派活 |
| S26 | 远程也能跑，不用守电脑 | 13 | 8 远程 |
| S27 | 合上电脑，照样干活 | 10 | 8 远程 |
| S28 | 手机 App，随时看进度 | 11 | 8 远程 |
| S29 | 出门在外，照样盯着 | 10 | 8 远程 |
| S30 | 都讲完了，汇总一下 | 10 | 9 汇总 |
| S31 | 免费开源，不用换模型 | 12 | 9 汇总 |
| S32 | 换个管法，五个一起上 | 11 | 9 汇总 |
| S33 | 各家订阅的钱照付 | 10 | 9 汇总 |
| S34 | 资源都在 ai 仓库共享群 | 12 | 10 收尾 |
| S35 | 评论区见，进群拿资源 | 10 | 10 收尾 |
| 合计 | | 381 字 | |

## 分镜（横版 1920×1080，10 场，Remotion 动画 + 真实截图窗）

| 场 | 画面 | 屏上字 | 口播 |
|---|---|---|---|
| 1 结果 | 第 1 帧即结果画面：左官网真实截图 readme-hero.jpg（五个 agent 并行干活界面 + 手机角）；右大字“一句话，五个 AI 同时开工”+ 红印章“真实截图”+ 来源行“Orca 官网 orca.dev · 2026-12-02”；S03 起顶部出现青色群胶囊 | 一句话，五个 AI 同时开工 | S01–S05 |
| 2 总览 | 4 行关键数字：免费 $0（软件本身）/ 开源 MIT（代码全公开）/ 15 万星（2026-12-02 实测）/ 30+ CLI agent | 免费开源，十五万星 | S06–S07 |
| 3 免费 | 左卡片：免费 $0 / MIT 开源协议 / 2026 年 3 月建仓 / GitHub 15 万星；小字注“免费的是软件本身，agent 订阅费照付”；右证据窗：homepage-orca-dev.png 官网首页截图；右上红印章“能上” | 免费 $0 | S08–S11 |
| 4 隔离 | 左卡片：一个任务一个工作区 / 每个 agent 各干各的 / 真的 git 工作区；右证据窗：parallel-worktrees.jpg；印章“不打架” | 各干各的，不打架 | S12–S15 |
| 5 对比合并 | 左：并排看 diff / 挑最好的合并进主分支 / 差的直接扔掉；右：两张迷你 diff 卡（Claude Code +12 −3；Codex +9 −5）+“合并 ✓”徽章；印章“挑赢家” | 挑最好的合并 | S16–S18 |
| 6 agent | 左：agent 名字 chips 网格（Claude Code / Codex / Cursor / Gemini / OpenCode / Pi / Grok / Antigravity / Copilot / Kimi / Qwen Code / Kiro + 任意 CLI agent）；右证据窗：chat-or-terminal.jpg；印章“30+” | 谁都能跑 | S19–S22 |
| 7 派活 | 左卡片：Slack、Linear、GitHub 里喊一声 / 回来就是测过的 PR / 急事手机上直接回；右证据窗：bots.jpg；印章“派活” | 群里喊一声就行 | S23–S25 |
| 8 远程 | 左卡片：SSH 主机、云端虚拟机 / 合上电脑 agent 照样干 / 手机 App 随时看进度；右证据窗：remote.jpg；印章“不断线” | 合上电脑照样干 | S26–S29 |
| 9 汇总 | 4 行对比表（免费 $0 / 开源 MIT / 并行隔离 / 手机+远程）+ 底部大字“不用换模型，换个管法”+ 来源行“事实：orca.dev · github.com/stablyai/orca · 2026-12-02 · agent 各自的网络与订阅另算” | 都讲完了，汇总一下 | S30–S33 |
| 10 收尾 | 大字：资源都在 ai 仓库共享群；副字：评论区见；来源行：事实来源 orca.dev · github.com/stablyai/orca · 2026-12-02 | 评论区见，进群拿资源 | S34–S35 |

## 制作参数

- Remotion：复制 gemini07-remotion 项目改（同款米黄底、白卡片、红印章、烧录大字幕 48px 白字黑边），新组合 Orca08，1920×1080，30fps。
- 配音：35 句分别用 raw_edge_tts.py 生成（zh-CN-XiaoxiaoNeural，+10%），逐句核时长再拼 timeline（LEAD 12f / GAP 12f / TRAIL 18f）。TTS 用 ~/workspace/venvs/asr/bin/python 跑。
- 音乐：bgm-mixkit.mp3 音量 0.5，输入级 -stream_loop 预循环（不在 filter 里循环），静音版和混音版分开命名。
- 校验：ffprobe 确认音频流；ASR 听一遍口播；逐场抽帧看卡片、字幕、截图窗有无出画；总时长约 115 秒；第 1 帧验是结果画面。
- 封面：横版 1920×1080，深色终端风 + 青色胶囊“AI · 上车合集”+ 大标题 + 底部黄色胶囊“每天一个可视化概念”（只放封面，视频内不放）。背景用 readme-hero.jpg 压暗。
- 不用 ffmpeg zoompan 做缩放（05 期画面抖动教训）。

## 标题 / 描述 / 标签（拟好，等用户批，明天发）

- 标题（≤30 字，拟）：一句话，五个 AI 同时开工！Orca 免费开源（21 字）
- 描述（拟）：Orca 是 Stably AI 的开源 ADE（智能体开发环境），软件本身免费开源 MIT，GitHub 15 万星（2026-12-02 实测）。一句话同时扇给多个 AI 编程助手，Claude Code、Codex、Cursor、Gemini、OpenCode 等 30 多个都能跑，每个待在独立的 git 工作区里互不干扰，跑完并排对比、挑最好的合并进主分支。桌面三端 + 手机 App，还能远程跑、Slack 里派活。注意：免费的是软件本身，各家 agent 的订阅费照付。资源都在评论区 ai 仓库共享群。
- 标签：#AI #Orca #人工智能 #编程 #开源

## 文件

- 本计划：~/workspace/douyin-ai-video/plan-08-orca.md
- Remotion 项目：~/workspace/douyin-ai-video/orca08-remotion/
- TTS：~/workspace/douyin-ai-video/media/orca08/tts/
- 真实截图：~/workspace/douyin-ai-video/media/orca08/shots/（homepage-orca-dev.png、repo-github.png、readme-hero.jpg、parallel-worktrees.jpg、bots.jpg、chat-or-terminal.jpg、remote.jpg、orca-cli.jpg；官网 + 仓库 README 官方图，2026-12-02 当天取；orca-cli.jpg 本期未用上，备用）
- 成片：~/workspace/douyin-ai-video/media/orca08/orca08-1920x1080.mp4（混音版）、-silent.mp4（静音版）
- 封面：~/workspace/douyin-ai-video/media/orca08/orca08-cover-1920x1080.png

## 未核实 / 待确认

- 音频未在手机上听过（ASR 校验通过，同之前各期）。
- 最新版本号没写进视频（每天发版，写了就过期）。
- Orca 官方没有定价页、无付费档——README 只写“免费开源 MIT”，视频只说“软件本身免费”，不写“永远免费”这类承诺。
