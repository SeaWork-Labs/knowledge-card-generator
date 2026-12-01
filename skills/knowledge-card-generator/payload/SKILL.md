---
name: knowledge-card-generator
description: 输入主题、标题或一段文案，自动生成视觉感强的微信公众号知识卡片（深色玻璃拟态+渐变风格 HTML 竖版长图），并渲染为 1080px 宽高清 PNG 便于分享。当用户要求"生成知识卡片、做一张公众号分享图、把内容做成信息图/微信长图/知识卡片"时使用。输出可直接发朋友圈或公众号。
version: 1.0.0
display_name: 知识卡片生成器
display_name_en: Knowledge Card Generator
description_zh: 输入主题、标题或一段文案，自动生成视觉感强的微信公众号知识卡片——深色玻璃拟态+渐变风格的 HTML 竖版长图，并渲染为 1080px 宽高清 PNG，便于直接分享到朋友圈或公众号。适用于把商业洞察、方法论、金句等内容做成可转发的视觉卡片。
description_en: Automatically generate visually polished WeChat knowledge cards from a topic, title, or passage — a dark glassmorphism + gradient vertical HTML poster, rendered to a 1080px-wide HD PNG ready to share. Use when the user asks for a knowledge card, shareable image, infographic, or WeChat long-image.
metadata:
  display_name_zh: 知识卡片生成器
  display_name_en: Knowledge Card Generator
  version: 1.0.0
---

# 知识卡片生成器

## 概述
将任意主题、标题或一段观点，自动生成一张适合微信公众号 / 朋友圈分享的竖版知识卡片：深色玻璃拟态 + 渐变风格 HTML 长图，并渲染为高清 PNG。解决"内容很好、但缺一张好看配图才能传播"的痛点。

## 何时使用
- 用户给出主题 / 标题 / 一段文案，要求"生成知识卡片、做一张分享图、信息图、微信长图"
- 用户要把文章金句、商业洞察、方法论做成可转发的视觉卡片
- 触发词：知识卡片、公众号卡片、分享图、信息图、长图、卡片生成、做成卡片

## 工作流
1. **解析输入**：明确主题、核心观点，以及需要展开的几个模块（通常 3–6 个）。
2. **结构化**：按下方"卡片模块库"把内容排成模块序列。
3. **生成 HTML**：复制 `assets/template.html`，替换文案与模块，保持设计系统一致。
4. **渲染 PNG**：运行 `node scripts/render_card.mjs 路径/卡片.html`，在同目录生成同名高清 PNG（1080px 宽，deviceScaleFactor=3）。
5. **交付**：把 HTML 与 PNG 一并交给用户，说明可直接发微信 / 公众号。

## 设计系统（必须遵循，保证系列视觉一致）
- **画布**：宽 1080px，圆角 40px，内边距 72–80px，深色背景。
- **背景**：深蓝紫渐变（`#0a0e24` → `#141a3f`）+ 三处光晕（蓝 / 青 / 紫 radial-gradient）。
- **玻璃质感**：卡片用 `background: rgba(255,255,255,.045)`，`border: 1px solid rgba(255,255,255,.08)`，`backdrop-filter: blur`（如支持）。
- **配色变量**：
  - 主文字 `#eef1fb`、次文字 `#aab2d4`、弱文字 `#7c85ad`
  - 青 `#2dd4bf`、蓝 `#5b9dff`、金 `#f6c453`、红（贬值/负面）`#ff7a8a`、紫（结论）`#a78bfa`
- **字体**：`-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif`；标题用渐变文字（`background-clip:text; color:transparent`）。
- **字号节奏**：主标题 90px、副标题 30px、模块标题 30px、正文 24–33px、小标注 18–22px。
- **强调手法**：金/青渐变高亮关键词；红=贬值/负面，青=升值/正面，紫=结论。
- **分隔**：模块间用渐变横线 `---`，或以金底白字圆角方块作序号徽章。

## 卡片模块库（直接组合，顺序可调整）
1. **头部**：kicker 胶囊（如「AI 时代 · 商业洞察」）+ 渐变主标题 + 副标题。
2. **引言 lead**：左侧渐变竖条的高亮一段话。
3. **双栏对比 duo**：旧 vs 新 / 好 vs 坏，两卡并列。
4. **转折 turn**：「过去 → 现在」两栏 + 金色箭头。
5. **核心金句 quote**：大字号，关键词用金色高亮。
6. **三场景 scenes**：三列卡片，每卡含「旧·有市场 → 新·免费」对比。
7. **价值迁移 rise**：升/贬值能力网格（青色 + 勾形标记）。
8. **结论 note**：紫色左边框的警示/总结块。
9. **落款 foot**：品牌名（默认「王广辉的AI领导力工坊」）+ 元信息（如「知识卡片 · 欢迎转发分享 / AI领导力 · 认知即资产」）。

## 资源
- `assets/template.html`：完整可运行的示例卡片（深色玻璃拟态 + 渐变，含全部模块 CSS）。**直接复制后替换文案即可**，改标题、配色不影响版式；文件内已用注释标注各替换点。
- `scripts/render_card.mjs`：Node 渲染脚本。使用 Playwright，自动定位已安装的 Chromium；若版本不匹配会回退扫描 `ms-playwright` 目录；无浏览器则提示 `npx playwright install chromium`。

## 渲染与依赖
- 依赖 Node.js + Playwright（含 Chromium）。
- 用法：`node scripts/render_card.mjs 卡片.html [可选输出.png]`
- 无 Playwright / Chromium 时：先在浏览器打开 HTML 手动截图，或在用户授权下安装。

## 注意事项
- 文件名：`知识卡片_<主题>.html` 与同名 `.png`。
- 落款品牌名默认「王广辉的AI领导力工坊」，按用户要求替换。
- 控制总高度：模块过多时合并或精简，保证"一屏可读的长图"体验。
- 文案精炼有力，每模块一句核心，避免过度堆砌。
- 中文路径用 setContent 注入，避免 file:// 编码问题（脚本已处理）。
