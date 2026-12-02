# 抖音 AI 视频 07 号计划：Gemini 上车全渠道合集（横版长版）

> 账号：小影数学（07050908kkk），AI 工具“能上车的全渠道合集”系列第 5 期（ep07）。
> 格式：横版 1920×1080，约 120 秒，Remotion 动画信息图 + 真实素材混入（合集例外规则）。
> 状态：**成片已做完并验完（2026-12-02），未发布**。等用户批了标题文案再发。
> 终验：混音版 114.3 秒，1920×1080，h264+aac（6.22MB）；静音版同规格（4.26MB）；ASR 37 句全对上顺序（tiny 模型同音字/英文误听是模型局限）；10 场抽帧全验过，卡片、字幕、截图窗、印章无出画；第 1 帧已验是结果画面（对话卡完整可见）；音频电平口播 -21.0 dB 压过 BGM（-29.5 dB）8.4 dB，峰值 -4.0 dBFS；封面 1920×1080 已做。未核实：音频未在手机上听过（ASR 校验通过，同之前各期）；AI Studio 免费层各模型具体 RPM/RPD、Antigravity 每周额度具体数字：Google 不公开，视频里未写具体数字。
> 本期唯一改动（2026-12-01 晚复盘定）：**钩子改掉：前 3 秒先放结果画面，不先报价格问句**。06 期开头是价格/问题问句，5 秒完播只有 14.79% 没留住人。本期第 1 帧就是 Gemini 干完活的结果画面（真实实测：Antigravity CLI 一句话排出的下周学习计划），再倒回来讲怎么上车。开场顺序：结果画面 → 群钩子 → 各渠道盘点 → 汇总 → 结尾群钩子。群钩子仍保留（开头原话不变），但第 1 帧画面必须是结果。

## 事实（已核实，2026-12-02 查官方页；来源见下表）

| 渠道 | 价格 | 约人民币 | 能得到什么 | verdict |
|---|---|---|---|---|
| 免费档 Free（Gemini App） | $0/月 | 0 元 | Gemini App 网页+App：自动选模型、生图改图、Deep Research、Gemini Live、Canvas、Skills、Google Flow、Gemini Notebook；Gemini 4 Hydrogen；15 GB 存储 | 能上 |
| Google AI Plus | $4.99/月 | 约 ¥33 | Free 全部 + Gemini 4 Hydrogen、2 倍额度、200 Flow Credits、Gemini 进 Gmail/Vids、Gemini in Chrome、400 GB 存储 | 轻度 |
| Google AI Pro | $19.99/月 | 约 ¥133 | Free 全部 + Gemini 4 Neon + Hydrogen、4 倍额度、1,000 Flow Credits、Antigravity 入门级 agent 额度、5 TB 存储、YouTube Premium Lite | **最值** |
| Google AI Ultra | $99.99/月起（5x）；$199.99/月（20x） | 约 ¥666 起 | Pro 全部 + 最高权限 Gemini 4 Carbon + Neon + Hydrogen、5x/20x 额度、10,000/25,000 Flow Credits、Project Genie、YouTube Premium 家庭版、20 TB 起存储 | 重度 |
| Antigravity（App/CLI agy/IDE） | $0/月个人档 | 0 元 | 个人免费：每周刷新的 agent 基础额度、Tab 补全无限、Gemini 4 Hydrogen；Pro/Ultra 加额度（5 小时刷新） | 写代码 |
| AI Studio 免费 API | $0（免费层） | 0 元 | 免费层：部分模型免费输入输出（如 Gemini 4 Hydrogen、Flash 类）；Gemini 4 Carbon/Argon/Neon 不在免费层；额度按项目在 AI Studio 里看；免费层内容可能用于改进产品 | 开发者 |

- 汇率：1 美元 ≈ 6.66 元（2026-12-02，Finnhub/多家外汇源）。
- **Gemini CLI 变了（本期重点提醒）**：免费个人档已于 2026-06-18 并入 Antigravity CLI；现在 Gemini CLI 只留给企业版 Gemini Code Assist（Standard/Enterprise）用户，免费档/Pro/Ultra 用户一律走 Antigravity CLI（`agy`）。老说法“每天 1000 次免费”已失效，视频里不写。
- 开场结果画面是**真实实测**：2026-12-02 用本机已登录的 Antigravity CLI（`agy` 1.5.18，账号 zhangromeo014@gmail.com）跑了一句“请排一份下周学习计划，周一到周日，每天一句话”，Gemini 当场返回 7 行计划（见分镜场 1，原文照录）。
- 国内直连用不了：Google 服务在中国大陆无法直接访问，订阅需境外支付。视频只说这一句，不展开绕过方法。
- 不讲的：学生优惠、第三方代充、企业版 Workspace/Enterprise 细价（只在计划表里留一行出处）。

## 价格来源清单（2026-12-02 核实）

| 来源 | URL | 核实内容 |
|---|---|---|
| Gemini 官方订阅页 | https://gemini.google/subscriptions/ | Free $0 / Plus $4.99 / Pro $19.99 / Ultra $99.99 起（5x）· $199.99（20x）；各档模型（Hydrogen/Neon/Carbon）、额度倍数、Flow 点数、存储；当天截图 full-shot-gemini-subs.png |
| Antigravity 官方定价页 | https://antigravity.google/pricing | 个人档 $0/月、每周 agent 基础额度、Gemini 4 Hydrogen；Pro 加 Neon/Carbon；当天截图 full-shot-antigravity.png |
| Gemini CLI 官方 README | https://github.com/google-gemini/gemini-cli （README 顶部 IMPORTANT 横幅） | 免费档 2026-06-18 已并入 Antigravity CLI；Gemini CLI 现仅企业 Code Assist |
| AI Studio 官方定价页 | https://ai.google.dev/gemini-api/docs/pricing | 免费层“Free input & output tokens”；Carbon/Argon/Neon 明确不在免费层；当天截图 full-shot-aistudio.png |
| 汇率 | Finnhub 2026-12-02 | 1 USD = 6.6624 CNY |

## 用户定的钩子（原样放进视频）

- 开头就说：**“评论区有我的 ai 仓库共享群，视频里的资源都在里面”**（S03+S04）。
- 结尾再钩一次进群拿资源。群名就是 ai 仓库共享群，在评论区。**不编群号、二维码、进群链接。**

## 风格（照抄 06 期）

- 全程不露脸；米白暖纸底 #F6EEDC 配深色终端卡，大字标题，底部大号白色描边字幕 48px。
- 每渠道一枚红字印章 verdict（旋转 -5°）。
- 真实素材（合集规则必须混入）：官方定价页当天截图放各渠道场景右侧证据窗，配来源行；开场结果画面是真实 Gemini 输出原文。
- 10 场：结果钩子 → 总览 → 免费档 → Plus → Pro → Ultra → Antigravity → AI Studio → 汇总 → 收尾。

## 口播文案（37 句，每句 ≤18 字，口语化）

| 段 | 文案 | 字数 | 场景 |
|---|---|---|---|
| S01 | 一句话，活就干完了 | 9 | 1 结果 |
| S02 | 这就是 Gemini 的结果 | 10 | 1 结果 |
| S03 | 评论区有我的 ai 仓库共享群 | 13 | 1 结果 |
| S04 | 视频里的资源都在里面 | 11 | 1 结果 |
| S05 | 六个渠道，一次讲清楚 | 10 | 1 结果 |
| S06 | 先看全景，六个渠道 | 9 | 2 总览 |
| S07 | 免费零元，最高两百 | 10 | 2 总览 |
| S08 | 先说免费档，零元就能上 | 11 | 3 免费 |
| S09 | 网页 App 都能直接用 | 10 | 3 免费 |
| S10 | 深度研究 Canvas 都有 | 11 | 3 免费 |
| S11 | 免费档日常够用了 | 9 | 3 免费 |
| S12 | 再说 Plus，四块九一月 | 11 | 4 Plus |
| S13 | 额度翻倍，变成两倍 | 9 | 4 Plus |
| S14 | 还多了四百 G 空间 | 10 | 4 Plus |
| S15 | 重点来了，Pro 十九块九 | 12 | 5 Pro |
| S16 | Neon 模型，四倍额度 | 11 | 5 Pro |
| S17 | 还送一千 Flow 点数 | 10 | 5 Pro |
| S18 | 普通人，选它最值 | 9 | 5 Pro |
| S19 | 用得狠的，看 Ultra | 9 | 6 Ultra |
| S20 | 九十九美元起步 | 8 | 6 Ultra |
| S21 | Carbon 模型，额度拉满 | 12 | 6 Ultra |
| S22 | 重度用户再考虑 | 9 | 6 Ultra |
| S23 | 写代码，走 Antigravity | 11 | 7 Antigravity |
| S24 | 个人免费，每周额度 | 9 | 7 Antigravity |
| S25 | 终端 agy 直接开干 | 10 | 7 Antigravity |
| S26 | 老 CLI 免费档已并入 | 10 | 7 Antigravity |
| S27 | 自己搭工具，走 AI Studio | 12 | 8 AI Studio |
| S28 | 部分模型免费调用 | 9 | 8 AI Studio |
| S29 | 顶级模型不免费 | 8 | 8 AI Studio |
| S30 | 额度在后台按项目看 | 10 | 8 AI Studio |
| S31 | 六个渠道，都讲完了 | 9 | 9 汇总 |
| S32 | 只想试试，免费档就行 | 10 | 9 汇总 |
| S33 | 天天要用，Pro 最值 | 9 | 9 汇总 |
| S34 | 大陆直连用不了 | 8 | 9 汇总 |
| S35 | 订阅还得走境外支付 | 10 | 9 汇总 |
| S36 | 资源都在 ai 仓库共享群 | 12 | 10 收尾 |
| S37 | 评论区见，进群拿资源 | 10 | 10 收尾 |
| 合计 | | 368 字 | |

## 分镜（横版 1920×1080，10 场，Remotion 动画 + 真实截图窗）

| 场 | 画面 | 屏上字 | 口播 |
|---|---|---|---|
| 1 结果 | 第 1 帧即结果卡：左手机对话模拟（“一句话：排一份下周学习计划”→ Gemini 回复 7 行计划原文）；右大字“一句话，活就干完了”+ 红印章“真实结果”+ 来源行“Antigravity CLI（Gemini）2026-12-02 实测”；S03 起顶部出现青色群胶囊 | 一句话，活就干完了 | S01–S05 |
| 2 总览 | 6 根横向价格条（Free $0 / Plus $4.99 / Pro $19.99 / Ultra $99.99 起 / Antigravity $0 / AI Studio $0），Pro 那根黄色高亮 + “最值”小印章 | 六个渠道，一次讲清楚 | S06–S07 |
| 3 免费档 | 左卡片：免费档 $0（约 0 元）/ Gemini 4 Hydrogen / 深度研究·Live·Canvas / 15 GB；右证据窗：plan-free.png 官方订阅页截图；右上红印章“能上” | 免费档 $0 | S08–S11 |
| 4 Plus | 左卡片：Plus $4.99（约 ¥33）/ 2 倍额度 / 400 GB；右证据窗：plan-plus.png；印章“轻度” | Plus $4.99 | S12–S14 |
| 5 Pro | 左卡片：Pro $19.99（约 ¥133）/ Neon 模型 / 4 倍额度 / 1,000 Flow / 5 TB；右证据窗：plan-pro.png；印章“最值” | Pro $19.99 | S15–S18 |
| 6 Ultra | 左卡片：Ultra $99.99 起（约 ¥666）/ Carbon 模型 / 5x·20x 额度 / 10,000–25,000 Flow / 20 TB 起；右证据窗：plan-ultra.png；印章“重度” | Ultra $99.99 起 | S19–S22 |
| 7 Antigravity | 左卡片：Antigravity $0 个人档 / 每周 agent 额度 / Tab 补全无限 / 终端 agy；小字注“Gemini CLI 免费档 2026-06-18 已并入 Antigravity CLI”；右证据窗：antigravity-free.png；印章“写代码” | Antigravity $0 | S23–S26 |
| 8 AI Studio | 左卡片：AI Studio 免费 API $0 / 部分模型免费调用 / Carbon·Neon 不免费 / 额度按项目看；右证据窗：aistudio-free.png；印章“开发者” | AI Studio $0 | S27–S30 |
| 9 汇总 | 6 行对比表（渠道 | 价格 | verdict 印章）+ 底部大字“天天要用，Pro 最值”+ 来源行“价格：Google 官方定价页，2026-12-02 · 大陆直连用不了，订阅走境外支付” | 六个渠道，都讲完了 | S31–S35 |
| 10 收尾 | 大字：资源都在 ai 仓库共享群；副字：评论区见；来源行：价格来源 gemini.google/subscriptions · antigravity.google/pricing · ai.google.dev · 2026-12-02 | 评论区见，进群拿资源 | S36–S37 |

### 开场结果画面原文（Antigravity CLI 实测，2026-12-02）

提示词：“请排一份下周学习计划，周一到周日，每天一句话，每句不超过10个字，只输出7行，不要多余解释”
返回：
- 周一：定目标并预习
- 周二：听课整理笔记
- 周三：做题巩固难点
- 周四：复盘错题补漏
- 周五：拓展阅读积累
- 周六：模拟自测检验
- 周日：总结复盘休息

## 制作参数

- Remotion：复制 muselink06-remotion 项目改（同款米黄底、白卡片、红印章、烧录大字幕 48px 白字黑边），新组合 Gemini07，1920×1080，30fps。
- 配音：37 句分别用 raw_edge_tts.py 生成（zh-CN-XiaoxiaoNeural，+10%），逐句核时长再拼 timeline（LEAD 12f / GAP 12f / TRAIL 18f）。
- 音乐：bgm-mixkit.mp3 音量 0.5，输入级 -stream_loop 预循环（不在 filter 里循环），静音版和混音版分开命名。
- 校验：ffprobe 确认音频流；ASR 听一遍口播；逐场抽帧看卡片、字幕、截图窗有无出画；总时长约 120 秒。
- 封面：横版 1920×1080，深色终端风 + 青色胶囊“AI · 上车合集”+ 大标题 + 底部黄色胶囊“每天一个可视化概念”（只放封面，视频内不放）。
- 不用 ffmpeg zoompan 做缩放（05 期画面抖动教训）。

## 标题 / 描述 / 标签（拟好，等用户批，不发布）

- 标题（≤30 字，拟）：一句话活就干完了！Gemini 六个渠道一次讲清（20 字）
- 描述（拟）：Gemini 上车六个渠道一次讲清：免费档 0 元就能用，Plus 4.99 美元（约 33 元），Pro 19.99 美元（约 133 元）最值，Ultra 99.99 美元（约 666 元）起，写代码走 Antigravity 个人免费档，自己搭工具走 AI Studio 免费 API。注意：老 Gemini CLI 免费档已于 2026 年 6 月 18 日并入 Antigravity CLI。价格来自 Google 官方定价页（2026-12-02）。大陆直连用不了，订阅走境外支付。资源都在评论区 ai 仓库共享群。
- 标签：#AI #Gemini #人工智能 #谷歌 #编程

## 文件

- 本计划：~/workspace/douyin-ai-video/plan-07-gemini.md
- Remotion 项目：~/workspace/douyin-ai-video/gemini07-remotion/
- TTS：~/workspace/douyin-ai-video/media/gemini07/tts/
- 真实截图：~/workspace/douyin-ai-video/media/gemini07/shots/（plan-free/plus/pro/ultra.png、antigravity-free.png、aistudio-free.png；全页原图 full-shot-*.png；来源：Google 官方页 2026-12-02 当天截）
- 成片：~/workspace/douyin-ai-video/media/gemini07/gemini07-1920x1080.mp4（混音版）、-silent.mp4（静音版）
- 封面：~/workspace/douyin-ai-video/media/gemini07/gemini07-cover-1920x1080.png

## 未核实 / 待确认

- 音频未在手机上听过（ASR 校验通过，同之前各期）。
- Ultra 的 $199.99（20x）档只在总览条和汇总表里提了一句，未单开场景。
- AI Studio 免费层各模型具体 RPM/RPD 数字：Google 现按项目在 AI Studio 内显示，不再给公开统一表，视频里只说“额度在后台按项目看”，不写具体数字。
- Antigravity 免费档每周 agent 额度：Google 不公布具体数字，视频里只说“每周额度”。
