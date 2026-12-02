# PROJECT LOG

## 记录规则

- 每次更新上线后，都必须在本文件追加一条记录。
- 记录内容至少包括：日期、commit hash、是否已 push 到 `main`、Vercel 自动部署触发情况、修改摘要、验证结果和已知遗留问题。
- 如果更新影响项目状态、结构、部署规则、设计规则或重要已完成功能，需要同步更新 `PROJECT_HISTORY.md`。

## 2026-08-05

### 收尾记录：动画生命周期架构文档归档

- 功能提交：`530502e docs: record animation lifecycle closeout`。
- 分支：`main`。
- 远端：本次记录提交后 push 到 `origin/main`。
- 上线方式：Vercel 监听 GitHub `main` 自动部署；项目配置中 `vercel.json` 使用 `npm ci` 安装、`npm run build:vercel` 构建。
- 修改内容：
  - 新增 `docs/animation-lifecycle.md`，归档首页 Opening、Hero、Section Reveal、Contact/MagicBento/SpecularFrame 的动画生命周期边界；
  - 明确 `motion-ready` 只允许作为 Hero 首屏兜底，不应扩展到全站 `[data-reveal]` 或 `.split-char`；
  - 记录 Section ScrollTrigger 必须在 Opening 完成并隐藏覆盖层后初始化；
  - 记录 Contact 视觉异常的排查优先级，避免后续通过删除边框、伪元素或 canvas 光效来规避生命周期问题；
  - 更新 `PROJECT_HISTORY.md`，把动画生命周期文档纳入当前架构说明。
- 今日代码修改摘要：
  - `f71dfeb` 修复 Profile 桌面端图片裁切与圆角贴合；
  - `f179125` 对齐 Contact 联系卡片与 Strengths 卡片的 reveal 动效；
  - `f85d924` 优化 Profile 模块整体展开节奏；
  - `6ca30b8` 微调 Contact 标题字号；
  - `b59c243` 优化首页 opening sequence 启动时机、CSS fallback、Hero SplitText 事件竞态和后续 section reveal 生命周期。
- 涉及文件：
  - `docs/animation-lifecycle.md`；
  - `PROJECT_LOG.md`；
  - `PROJECT_HISTORY.md`；
  - 今日前序代码提交涉及 `app/components/PortfolioMotion.tsx`、`app/components/SplitText.tsx`、`app/globals.css`、`app/page.tsx`。
- 验证结果：
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示；
  - `pnpm test` 串行重跑通过，2/2；
  - 曾并行运行 `pnpm run build` 与 `pnpm test`，测试内置构建一度因同时清理 `dist/client/work` 出现 EACCES；串行重跑后通过，判断为并发构建输出目录冲突，不是代码失败。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，会产生既有 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`；
  - 构建过程中仍出现 Node `punycode` deprecation warning 与 experimental `glob` warning；
  - 未通过 Vercel API 或后台确认生产部署最终状态，推送后需以 Vercel 自动部署结果为准。

### 上线记录：首页首屏加载与动画生命周期修复

- 功能提交：本条记录所在提交。
- 分支：`main`。
- 远端：本次记录提交后 push 到 `origin/main`。
- 上线方式：不新建 Sites 项目；当前 `.openai/hosting.json` 中的 Sites 项目 ID 在当前账号下不可见，本次继续按项目既有生产规则通过 GitHub `main` 触发 Vercel 自动部署。
- 修改内容：
  - 优化 `PortfolioMotion` 的 opening sequence 启动时机，不再等待 Hero SplitText 准备完成才启动开场；
  - 将 opening 动画时长压缩到约 `1.7s`，并保留品牌标题、进度线和上下遮罩退场；
  - 为无 JS / JS 慢启动场景增加 CSS opening fallback，避免首次访问长时间停留在黑色 Opening 页面；
  - 修复 Hero SplitText 事件竞态，避免标题动画错过启动事件；
  - 将 `.motion-ready` 的即时可见规则收窄到 Hero，避免影响 Contact/MagicBento；
  - Section ScrollTrigger 改为 Opening 完成后初始化，Contact/MagicBento 由 section reveal 接管，卡片动画结束后清理 `transform` 和 `will-change`。
- 根因说明：
  - 10 秒停顿的主要原因不是 GSAP timeline 本身，而是首屏 motion 曾等待 Hero SplitText ready 后才开始，首次加载时 JS / hydration / SplitText 准备慢会让 Opening 遮罩持续停留；
  - Contact 多层边框是首屏优化中曾经使用过宽的 `.motion-ready #content [data-reveal]` / `.motion-ready .split-char` 全局规则，以及 ScrollTrigger 初始化提前，影响了 Contact 卡片自身的边框与 hover 合成层。
- 动画生命周期：
  - Opening：负责品牌标题、年份、进度线、遮罩退场与 Hero 进入触发；
  - Hero：在 Opening 期间初始化，不再阻塞 Opening；
  - Section ScrollTrigger：Opening 完成后统一初始化并 refresh；
  - Contact/MagicBento：等 Contact section 进入视口后由 section reveal 接管，MagicBento 只负责 hover / spotlight / particles。
- 验证结果：
  - `npm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示；
  - 本地预览使用 `http://localhost:3001/` 检查，未上线到新的 Sites 项目。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，会产生既有 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

### 上线记录：Profile 模块整体展开动效优化

- 功能提交：`f85d924 fix: tune profile reveal motion`。
- 分支：`main`。
- 远端：本次记录提交后 push 到 `origin/main`。
- 上线方式：当前 `.openai/hosting.json` 中的 Sites 项目 ID 在当前账号下不可见，本次按项目既有生产规则通过 GitHub `main` 触发 Vercel 自动部署。
- 修改内容：
  - 仅调整 `app/components/PortfolioMotion.tsx` 中 PROFILE 对应 motion 逻辑；
  - 为 `#about` 增加专用 `buildProfileMotion()`，其他模块继续使用原有 `buildSectionMotion()` 通用动画；
  - 抽出 `cardRevealEase = "power3.out"`，复用能力模块卡片 reveal 的 easing；
  - 左侧 `.id-card` 保留左向进入，但将 desktop duration 调整为 `0.82s`，并提前进入、提前结束；
  - 右侧 PROFILE 内容改为容器、介绍文字、经历 group、经历行轻微 stagger 的整体浮现；
  - 经历行 stagger 收紧到 desktop `0.09s` / mobile `0.08s`，避免逐条硬切；
  - `.portrait` clip reveal 仅压缩 timing / duration / overlap，没有新增 parallax 或独立图片动画。
- 动画时长变化：
  - desktop PROFILE 估算完成时间：约 `3.26s` → `2.05s`，缩短约 `37%`；
  - mobile PROFILE 估算完成时间：约 `1.86s` → `1.50s`。
- 验证结果：
  - `git diff --check -- app/components/PortfolioMotion.tsx` 通过；
  - `npm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示；
  - 本地预览 `http://localhost:3000/` 已启动用于检查首页。
- 发布备注：
  - 曾尝试读取 `.openai/hosting.json` 中的 Sites 项目 `appgprj_6a5c769de46481919ddc58b44cfacadd`，返回 `Sites project not found`；
  - 因此本次保持现有线上链路，通过 push 到 `origin/main` 触发 Vercel 自动部署。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，会产生既有 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

### 上线记录：Contact 联系卡片出场动画对齐

- 功能提交：`f179125 fix: align contact card reveal motion`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：当前 `.openai/hosting.json` 中的 Sites 项目 ID 在当前账号下不可见，本次按项目既有生产规则通过 GitHub `main` 触发 Vercel 自动部署。
- 修改内容：
  - 分析第四模块 Strengths 的卡片动画系统，确认其使用 `PortfolioMotion` 中的 GSAP timeline + ScrollTrigger；
  - 将 Contact 模块卡片 selector 从 `.contact-actions > *` 收窄为 `.contact-actions > .magic-bento-card`，避免内部 spotlight 层参与 stagger；
  - 移除两个 Contact 联系卡片上的独立 `data-reveal="fade"`，让电话和微信卡片只走与 Strengths 相同的 cards reveal；
  - 将 Contact 的 `MagicBento` hover 参数对齐 Strengths，复用同一套 hover motion language；
  - 保持 Contact 卡片尺寸、布局、颜色、边框、内容和联系方式不变。
- 动画方案：
  - Trigger：GSAP `ScrollTrigger`，标题进入视口后触发，`once:true`；
  - Initial：`autoAlpha:0`、desktop `y:78` / mobile `y:46`、desktop `scale:0.965` / mobile `scale:0.985`；
  - Animate：`autoAlpha:1`、`y:0`、`scale:1`；
  - Duration：desktop `1.18s` / mobile `0.88s`；
  - Stagger：desktop `0.17s` / mobile `0.11s`；
  - Ease：`power3.out`。
- 验证结果：
  - `npm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `npm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示；
  - `npm test` 串行重跑通过，2/2；
  - 本地预览 `http://localhost:3000/` 已检查 Contact 模块：电话卡片先出现，微信卡片按相同 stagger 跟进，hover magnetism / particles 正常；
  - 浏览器采样确认 Contact 两个真实卡片和 Strengths 卡片共享相同 initial transform / opacity，且两个 Contact 卡片不再带独立 `data-reveal`。
- 发布备注：
  - 曾尝试读取 `.openai/hosting.json` 中的 Sites 项目 `appgprj_6a5c769de46481919ddc58b44cfacadd`，返回 `Sites project not found`；
  - 因此本次保持现有线上链路，通过 push 到 `origin/main` 触发 Vercel 自动部署。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，会产生既有 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

### 上线记录：Profile 模块桌面端图片贴合修复

- 功能提交：`f71dfeb fix: align desktop profile image`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中 Profile 模块桌面端图片区域样式；
  - 在 `min-width:761px` 下为 `.portrait` 明确 `overflow:hidden`，并同步顶部圆角为 `var(--radius-rect) var(--radius-rect) 0 0`；
  - 在 `min-width:761px` 下为 `.portrait img` 明确 `display:block`、`width:100%`、`height:100%`、`border-radius:inherit` 与 `object-fit:cover`；
  - 让个人照片以 full-bleed image 方式完整覆盖卡片图片区域，并严格裁切在圆角范围内；
  - 保持 Profile 卡片尺寸、比例、动效、图片资源、文案和移动端布局不变。
- 问题原因：
  - 后续统一圆角规则将 `.id-card` 圆角提升为 `var(--radius-rect)`，但 Profile 图片容器和图片本身未同步桌面端裁切圆角；
  - 图片虽然已有绝对定位与 `object-fit:cover`，但桌面端父子裁切边界不一致，导致卡片背景在顶部和左右圆角内侧可见。
- 验证结果：
  - 本地预览启动于 `http://localhost:3000/` 并完成桌面端 Profile 卡片视觉检查；
  - 桌面端计算样式确认 `.portrait` 为 `overflow:hidden`，`.portrait img` 为 `display:block`、`object-fit:cover`，图片区域覆盖容器并由父级裁切；
  - `npm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示。
- 发布备注：
  - 本地 `.openai/hosting.json` 中的 Sites 项目 ID 在当前账号下不可见；
  - 按既有上线规则，本次通过 GitHub `main` 触发 Vercel 自动部署。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，会产生既有 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

## 2026-08-04

### 上线记录：首页作品集 PDF / 长图导出工具

- 功能提交：本条记录所在提交；前序导出脚本提交为 `f6bd80b Add portfolio export assets`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署；本次仅保留本地导出脚本，导出的 PDF / 长图产物不发布到 `https://www.chenynii.cn`。
- 修改内容：
  - 新增 `scripts/generate-portfolio-assets.mjs`，用于通过本地页面生成首页完整长图与单页 PDF；
  - `portfolio-homepage.png`、`portfolio-homepage.pdf` 与 `tmp/pdfs/portfolio-homepage-render.png` 仅作为本地交付 / 校验产物保留，不纳入线上发布；
  - `.gitignore` 与 `.vercelignore` 已排除首页导出的 PDF、PNG 和 PDF 渲染校验图，避免后续误提交或进入 Vercel 构建输入；
  - 导出脚本会等待图片与字体加载，滚动触发懒加载内容，并在截图前隐藏开场动画、滚动条和光标，稳定页面最终展示状态；
  - 未修改首页交互、视觉样式、Vercel 配置、依赖或生产运行逻辑。
- 涉及文件：
  - `scripts/generate-portfolio-assets.mjs`；
  - `.gitignore`；
  - `.vercelignore`；
  - `PROJECT_LOG.md`；
  - `PROJECT_HISTORY.md`。
- 验证结果：
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning、vinext route classification `Unknown` 提示，以及 Node `punycode` deprecation / experimental `glob` 提示；
  - `pnpm test` 通过，2/2，测试阶段构建仍有上述既有提示；
  - 静态文件检查确认 `portfolio-homepage.pdf` 为 1 页 PDF，`portfolio-homepage.png` 为 `2880 x 11980` PNG，渲染校验图为 `960 x 3994` PNG。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`；
  - 构建过程中仍出现 Node `punycode` deprecation warning 与 experimental `glob` warning；
  - 导出脚本依赖本机 Codex runtime 中的 Playwright 与 `pdf-lib` 路径，换机或 CI 使用前需要确认 runtime 路径可用。

### 上线记录：首页 opening sequence 时间压缩

- 功能提交：本条记录所在提交。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改首页 opening sequence 的 GSAP 时间参数；
  - 将首屏开场完成时间从约 `5.18s` 压缩到约 `3.46s`，减少约 `33.1%`；
  - 保持元素出现顺序、动画属性、动画曲线、视觉层级和设计节奏不变；
  - 保留当前工作区已有的打印预览样式，用于生成首页长图 / PDF 时禁用开场层与动态效果。
- 具体时间调整：
  - `.opening-mark__line`：`duration 0.82 -> 0.56`，`stagger 0.11 -> 0.075`；
  - `.opening-rail span`：`duration 1.05 -> 0.72`，timeline overlap `-=0.54 -> -=0.37`；
  - `.opening-mark` 退场：`duration 0.44 -> 0.30`，delay `+=0.22 -> +=0.14`；
  - `.opening-panel--top / bottom`：`duration 1.14 -> 0.78`，overlap `-=0.10 -> -=0.07`；
  - `heroEnter` label：`>-=0.08 -> >-=0.05`；
  - `.hero-portrait`：`duration 1.90 -> 1.24`，start `heroEnter-=0.50 -> heroEnter-=0.32`；
  - `.nav`：`duration 1.02 -> 0.66`；
  - `.hero-kickers`：`duration 0.88 -> 0.57`，delay `+=0.10 -> +=0.06`；
  - Hero title trigger hold：`duration 1.18 -> 0.77`，delay `+=0.32 -> +=0.21`；
  - `.hero-index`：`duration 0.72 -> 0.47`，delay `+=0.92 -> +=0.60`；
  - `.hero-disciplines`：`duration 0.82 -> 0.53`，delay `+=0.92 -> +=0.60`；
  - `.hero-lower / .hero-meta`：`duration 0.82 -> 0.53`，`stagger 0.12 -> 0.08`，delay `+=1.18 -> +=0.77`。
- 验证结果：
  - `npm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 本地预览启动于 `http://localhost:3002/`，首页可访问。
- 备份记录：
  - 已创建本次上线源码快照与 Git bundle 备份；
  - 备份目录：`backups/opening-sequence-timing-2026-08-04`。
- 发布备注：
  - 本地 `.openai/hosting.json` 中的 Sites 项目 ID 在当前账号下不可见；
  - 按 `PROJECT_HISTORY.md` 中记录的当前上线规则，本次通过 GitHub `main` 触发 Vercel 自动部署。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

## 2026-07-28

### 上线记录：桌面端项目模块高度与绿色标题排版优化

- 功能提交：`9461395 fix: tune desktop project layout`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中桌面端项目展示区样式；
  - 在 `min-width:1101px` 下用响应式平均值统一项目网格第 1 行和第 3 行高度；
  - 让左上「体验 / 界面」大卡片高度与右下「营销 / 运营」大卡片高度一致；
  - 同步压缩左下绿色圆形视觉卡片和「B 端 / 网页」卡片所在行高度；
  - 保持项目模块总行高、列宽、间距、圆角和移动端布局不变；
  - 优化绿色 `DESIGN POSITION / 09Y` 模块主标题桌面端排版，隐藏桌面强制换行并限制标题宽度，让英文自然换行；
  - 未修改英文文案、字体、字号、字重、移动端样式、作品图片、项目详情逻辑、Vercel 配置或部署配置。
- 验证结果：
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 本地预览曾启动于 `http://localhost:3001/` 供检查，未部署前已停止。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`；
  - Playwright 包存在但本机缺少浏览器二进制，未执行自动截图测量。

## 2026-07-27

### 上线记录：体验项目卡片移动端 Mockup 留白优化

- 功能提交：`f12bb2b fix: tune mobile experience card mockup`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中项目展示区移动端样式；
  - 将移动端「体验 / 界面」项目卡片主笔记本 Mockup 的最终生效宽度从超过卡片的 `102%` 收敛为 `84%`；
  - 将主笔记本从负向外扩 `left:-5%` 调整为 `left:8%`，让 Mockup 居中并恢复四周绿色背景留白；
  - 使用 `.project-grid .experience .laptop-front` 限定选择器，确保只影响移动端「体验 / 界面」卡片；
  - 保持图片完整显示，不裁切内容；
  - 未修改桌面端样式、其他项目卡片、作品图片、项目详情逻辑、Vercel 配置或部署配置。
- 验证结果：
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 曾尝试本地 headless Chrome 移动端截图验证，但现有 `SpecularFrame` / WebGL 在无 WebGL 环境下会触发运行时错误，未扩大本次 CSS 修复范围。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`；
  - 本地 headless Chrome 无 WebGL 环境下仍可能触发 `SpecularFrame` runtime error。

### 上线记录：营销项目卡片媒体区域下方留白优化

- 功能提交：`818eba6 fix: compact mobile project cards`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中项目展示区移动端样式；
  - 将移动端「体验 / 界面」与「营销 / 运营」项目卡片高度从固定 `520px` 收紧为 `clamp(410px,112vw,440px)`；
  - 将移动端「B 端 / 网页」项目卡片高度从固定 `320px` 收紧为 `clamp(280px,78vw,310px)`；
  - 收紧移动端项目卡片分类标签与标题文案的边距和标题/副标题间距；
  - 仅针对移动端「营销 / 运营」封面媒体组，将 `.campaign-phone` 与 `.campaign-tile` 最终生效位置调整到 `top:42%`，让三张图结束后更自然衔接标题内容；
  - 保持三张图片的宽高比例、资源路径、排列关系、`background-size` 和标题文案不变；
  - 未裁切或替换作品图片，未修改其他项目卡片、项目详情逻辑、Vercel 配置或部署配置。
- 验证结果：
  - `npm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 曾尝试本地 headless Chrome 移动端截图验证，但现有 `SpecularFrame` / WebGL 在无 WebGL 环境下会触发运行时错误，未扩大本次 CSS 修复范围。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

### 上线记录：桌面端项目卡片比例与营销封面完整展示优化

- 功能提交：`f40ceff fix: compact desktop project cards`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中项目展示区相关桌面端样式；
  - 在 `min-width:1101px` 下将 Project Cards 调整为更紧凑的 4 列非等高网格；
  - 缩短项目展示区整体纵向高度，保留大卡偏横向、小卡接近方形或轻微横向的 Masonry / Grid 节奏；
  - 保持移动端既有 flex 布局和卡片高度规则不变；
  - 调整「营销 / 运营」封面内部三张图的比例容器与位置；
  - 主手机 mockup 使用真实 `1074/2326` 比例与 `background-size: contain`，避免作品截图上下裁切；
  - 左右辅助截图使用各自真实比例容器与 `contain` 完整展示；
  - 将营销封面三张图整体下移，收紧图片组与底部标题文案之间的空白；
  - 未修改作品内容、图片资源、项目详情逻辑、Vercel 配置或部署配置。
- 验证结果：
  - 本地预览 `http://localhost:3001/` 已启动并由用户确认项目卡片整体高度比例满意；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - vinext 仍提示 `/` 路由在构建时分类为 `Unknown`。

### 上线记录：PROJECT 2 QQ 星亲子打卡图片替换

- 功能提交：`ff16e31 fix: replace qq star campaign detail image`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 定位 PROJECT 2「营销 / 运营」中「伊利 QQ 星亲子打卡」案例的图片引用；
  - 将错误的单张 `/work/project-campaign-04-qq-star.webp` 替换为 4 张新的纵向 WebP 分片；
  - 新增 `/work/project-campaign-04-qq-star-part-01.webp` 至 `/work/project-campaign-04-qq-star-part-04.webp`；
  - 为 4 张新切片补充真实 `width`、`height`；
  - 保留 `CaseGallery`、IntersectionObserver 渐进挂载逻辑和既有 `gallery is-sliced` 无缝拼接规则；
  - 未修改其他项目内容、其他页面样式、案例顺序、Vercel 配置或部署配置。
- 验证结果：
  - `npm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 静态校验：旧单图不再被页面引用，新切片数组满足 `isSliced: true`，详情页初始仍只挂载前 2 张图片，后续切片保持渐进加载。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：项目详情图片渐进挂载优化

- 功能提交：`1cbd94e fix: progressively load project detail images`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 新增项目详情 `CaseGallery` 渐进图片渲染逻辑；
  - 切片/多图案例首次打开时只挂载前 2 张真实 `<img>`；
  - 后续切片先保留等比例占位，进入弹窗滚动视口附近后再通过 IntersectionObserver 挂载真实图片；
  - 为详情图片补充真实 `width`、`height`，让占位保持原图片比例，减少滚动高度跳动；
  - 保留原 `gallery is-sliced` 结构和视觉规则，不改变切片顺序、gap、边框、圆角或无缝拼接效果；
  - 未修改作品内容、图片资源、案例顺序、Vercel 配置或部署配置。
- 验证结果：
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 通过，2/2，构建阶段仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 本地浏览器验证：Heychic 4 张切片初始只挂载前 2 张 `<img>`，后 2 张为占位；弹窗滚动后后续切片按预期挂载；
  - 本地浏览器验证：切片 gallery 计算样式保持 `rowGap: 0px`，中间切片无边框，最后一张保留底部边框和圆角。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - 本地仍有 5 个未跟踪旧版整张 WebP 文件，未纳入本次上线提交。

### 上线记录：项目详情长图 WebP 切片与无缝拼接

- 功能提交：`c598b22 fix: optimize project detail images`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 将项目详情页中超长作品图从原始 JPG 引用改为 WebP 资源；
  - 对 Heychic、AScoin、小 CK、伊利冬奥新春、ESD 音响等超长作品图按原始 JPG 宽度重新切成纵向 WebP 分片；
  - 更新 `app/page.tsx` 的案例 `src` 数据，让页面按原视觉顺序展示所有分片；
  - 保留原始 JPG 文件，不删除备份素材；
  - 新增仅识别 `*-part-xx.webp` 的切片样式标记，避免普通多图案例被误判为长图切片；
  - 对切片案例移除相邻图片间距、中间底部边框和中间说明文字，仅保留最后一张底部圆角/边框/说明，使视觉上接近一整张完整长图；
  - 未修改页面布局、组件逻辑、案例顺序或部署配置。
- 验证结果：
  - `npm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm test` 通过，2/2；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - 本地仍保留未被页面引用的旧版整张长图 WebP 作为废弃文件，未纳入本次上线提交。

### 上线记录：移动端 skip link 默认隐藏修复

- 功能提交：`f461a1c fix: hide mobile skip link focus issue`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 定位首页无障碍跳转链接 `<a className="skip" href="#content">跳到主要内容</a>`；
  - 将 `.skip` 默认隐藏方式从单纯 `transform` 位移改为视觉裁剪隐藏；
  - 保留键盘可见焦点时的 skip link 显示能力；
  - 增加 `.skip:focus:not(:focus-visible)`，避免移动端触屏滚动或普通 focus 状态让绿色按钮露出；
  - 未修改导航、页面布局、作品内容、动画时间线或部署配置。
- 验证结果：
  - 本地移动端预览 `390px × 844px` 首屏：`.skip` 保持 `1px × 1px`、`opacity:0`、`pointer-events:none`；
  - 本地移动端预览滚动到第二屏：`.nav is-fixed` 正常出现，`.skip` 仍保持隐藏；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 按项目脚本失败：脚本内部调用 `npm run build`，当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，`pnpm test` 脚本仍不能按字面执行；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：移动端导航左右安全距离对齐

- 提交：本次上线提交，push 后以 `origin/main` 最新提交为准。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中移动端导航宽度规则；
  - 在 `max-width: 768px` 下让 `.nav` 与 `.nav.is-fixed` 使用 `var(--shell)`；
  - 将既有 `max-width: 760px` 移动端导航宽度从 `calc(100vw - 24px)` 同步为 `var(--shell)`；
  - 使移动端顶部导航与下方个人信息卡片、正文内容使用一致的左右安全距离；
  - 保持导航圆角、背景、按钮尺寸、内部 padding 和桌面端样式不变。
- 验证结果：
  - 本地预览 `http://localhost:3001/` 已启动并由用户确认可以；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 按项目脚本失败：脚本内部调用 `npm run build`，当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，`pnpm test` 脚本仍不能按字面执行；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：移动端开屏文字排版优化

- 提交：本次上线提交，push 后以 `origin/main` 最新提交为准。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 仅修改 `app/globals.css` 中 opening sequence 的移动端断点样式；
  - 将开场断点从 `max-width: 767px` 对齐为 `max-width: 768px`；
  - 保持 `CHENYNII` 字号和字重不变，只通过副标题上边距增强与 `PORTFOLIO` 的呼吸感；
  - 收紧 `PORTFOLIO · 2017—2026` 的移动端字距，调整字号层级，并强制 `white-space: nowrap`；
  - 增加年份行与底部绿色横线之间的距离；
  - 未修改桌面端 opening sequence、Hero 内容、动画时间线、作品内容或部署配置。
- 验证结果：
  - 本地移动端预览 `390px × 844px`：`PORTFOLIO · 2017—2026` 保持单行且不溢出；
  - 本地窄屏预览 `320px × 700px`：`PORTFOLIO · 2017—2026` 保持单行且不溢出；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `npm test` 按字面执行失败：当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，项目真实验证继续使用 bundled Node.js 与 `pnpm`；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：恢复满意版开屏动画并同步移动端项目标签位置

- 线上状态：Vercel Production 已回滚到 `1612cd8`，该版本的首页开屏动画为当前满意基准。
- 提交：`67c7684 baseline: restore preferred opening animation`。
- 分支：`main`。
- 远端：将 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 将 `app/globals.css` 中 `.opening-sequence`、`.opening-panel`、`.opening-mark`、`.opening-mark__line`、`.opening-rail` 相关样式恢复到 `1612cd8` 的 opening animation 结构；
  - 删除后续 loading glow / 左侧锚定优化引入的 `.opening-sequence::before` 光晕层；
  - 保留项目卡片 `.card-top` 左上角定位修复，并将 `.work .project-card .card-top` 的 `right:auto` 逻辑应用到移动端；
  - 首页项目模块分类标签 `体验 / 界面`、`营销 / 运营`、`B 端 / 网页` 在 PC 与移动端均锚定到卡片左上角。
- 验证结果：
  - 用户确认当前首页开屏动画已经恢复到满意版本；
  - 本地创建稳定基准 commit `67c7684`；
  - `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 按项目脚本失败：脚本内部调用 `npm run build`，当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2；
  - 本地 dev server 已启动到 `http://localhost:3000/` 供上线前预览。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，`pnpm test` 脚本仍不能按字面执行；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：按预览注释精确锚定项目分类标签

- 提交：`7831472 fix: anchor project tags left on desktop`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 根据本地预览注释重新定位项目卡片图片区域内的分类标签 `.card-top`；
  - 在桌面断点 `min-width:761px` 下显式设置 `right:auto`，让标签文案真正锚定到左上角 `left:24px`；
  - 保留原有 `top:24px`、字体、字号、颜色、透明度、背景样式、图片、标题描述布局和 hover / reveal 动画；
  - 移动端继续沿用既有右上角位置。
- 验证结果：
  - `npm run lint`、`npm run build`、`npm test` 按字面执行失败：当前环境无 `npm` 命令；
  - 使用 bundled runtime 执行 `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `node --test tests/rendered-html.test.mjs` 通过，2/2；
  - 本地浏览器桌面端 `1440px` 量测：三个项目标签均距卡片左侧 `24px`；
  - 本地浏览器移动端 `460px` 量测：三个项目标签仍距卡片右侧 `24px`。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，项目真实验证继续使用 bundled Node.js 与 `pnpm`；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：Loading 进度条与文字基准线回归修复

- 提交：`8bd1e43 fix: restore loading rail alignment`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 修复 `.opening-mark` 使用 grid 左对齐后导致 `.opening-rail` 不再 stretch、进度条宽度塌陷的问题；
  - 将 loading 文字组改为 `flex` 纵向布局，容器自身维持左侧锚点，主标题和副标题共享同一个左侧基准线；
  - 为 `.opening-rail` 明确设置 `align-self: stretch`、`width: 100%` 和 `min-width: 100%`，恢复原位置、长度和 GSAP scaleX 动画承载面；
  - 保留已经优化过的绿色 glow 伪元素、`overflow: visible` 和 z-index 层级，不恢复光晕裁切问题；
  - 未修改 GSAP 动画时间、触发时机和 loading 退出逻辑。
- 验证结果：
  - 使用 bundled runtime 执行 `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 按项目脚本失败：脚本内部调用 `npm run build`，当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2；
  - 本地 dev server `http://localhost:3001/` 已热更新 CSS。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，`pnpm test` 脚本仍不能按字面执行；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：Loading 光晕与文字左对齐优化

- 提交：`90ee88c fix: refine loading glow alignment`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 将 `.opening-sequence` 顶层容器从 `overflow:hidden` 调整为 `overflow:visible`，避免首屏绿色光晕在视口边缘出现硬裁切；
  - 将绿色光晕从上下幕布背景中拆出，改为顶层伪元素的大范围柔和 `radial-gradient` 与 blur，保持黑底绿光风格；
  - 保留上下幕布、进度条样式与 GSAP timeline，不改变 loading 整体时长、触发逻辑和后续 Hero 入场；
  - 将 loading 文字容器改为桌面左侧锚点，并对标题、副标题行显式设置左对齐和左侧自对齐。
- 验证结果：
  - 使用 bundled runtime 执行 `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `pnpm test` 按项目脚本失败：脚本内部调用 `npm run build`，当前环境无 `npm` 命令；
  - 直接执行 `node --test tests/rendered-html.test.mjs` 通过，2/2；
  - 本地 dev server 可启动到 `http://localhost:3001/`，但 Playwright 浏览器二进制未安装，未完成自动截图。
- 已知遗留问题：
  - 当前环境无 `npm` 命令，`pnpm test` 脚本仍不能按字面执行；
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning。

### 上线记录：项目卡片分类标签桌面端左上对齐

- 提交：`8f268c4 fix: move project tags left on desktop`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 定位首页项目模块中的项目卡片分类标签 `.card-top`；
  - 在桌面断点 `min-width:761px` 下将项目卡片分类文字从右上移动到左上；
  - 保留原有 `top:24px`、左右边距、字体、字号、颜色、透明度、背景样式、图片和 hover / reveal 动画；
  - 移动端继续沿用既有右上角位置。
- 验证结果：
  - `npm run lint`、`npm run build`、`npm test` 按字面执行失败：当前环境无 `npm` 命令；
  - 使用 bundled runtime 执行 `pnpm run lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有既有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `node --test tests/rendered-html.test.mjs` 通过，2/2；
  - 本地浏览器桌面端 `1440px` 量测：三个项目标签均为 `justify-content:flex-start`，距卡片左侧 `24px`、顶部 `24px`；
  - 本地浏览器移动端 `390px` 量测：三个项目标签仍为 `justify-content:flex-end`，距卡片右侧 `24px`、顶部 `24px`。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - 当前工作区另有未暂存的 `app/globals.css` opening sequence 差异，未纳入本次提交。

### 状态复核：pnpm lint/build 当前真实通过

- 提交：本次为文档状态复核，尚未提交。
- 分支：`main`。
- 远端：本次复核时未 push。
- 上线方式：未触发 Vercel 部署。
- 修改内容：
  - 根据 2026-07-27 实际验证结果修正 `PROJECT.md`；
  - 将旧的 `SplitText` lint error、hooks warning、测试全部失败、CSS 失效图片构建告警记录标注为过期或待重新验证；
  - 明确当前环境没有可用的 `npm` 命令，项目实际验证使用 bundled Node.js 与 `pnpm`。
- 验证结果：
  - `node_modules` 已存在，跳过安装；
  - `npm run lint` 按字面执行失败：`npm` command not found；
  - `npm run build` 按字面执行失败：`npm` command not found；
  - `pnpm run lint` 通过，0 个 error，仍有 8 条 `@next/next/no-img-element` warning；
  - `pnpm run build` 通过，仍有 Vite chunk size warning 与 vinext route classification `Unknown` 提示；
  - `git status --short` 在验证前后均无输出，工作区 clean。
- 已知遗留问题：
  - `app/page.tsx` 仍使用原生 `<img>`，产生 8 条 Next.js 图片优化 warning；
  - 客户端产物仍有超过 500 kB 的 chunk size warning；
  - README 与包名仍保留脚手架标识；
  - 测试未在本次复核中重新运行，需要后续单独确认。

## 2026-07-26

### 上线记录：首屏 Hero 动画可见性修复

- 提交：`5cae469 Make hero entrance visible after opener`。
- 分支：`main`。
- 远端：已 push 到 `origin/main`。
- 上线方式：Vercel 监听 `main` 自动部署。
- 修改内容：
  - 修复开场层 `.opening-sequence` 背景遮挡 Hero 动画的问题；
  - 将 `.opening-sequence` 背景从黑色改为透明，让上下遮罩退场时露出 Hero 本体；
  - 调整 `PortfolioMotion` 中 Hero 文案进入时间点，让标题、顶部信息、年份、右侧设计方向、描述和 CTA 在首屏画面中可见地依次进入；
  - 保留既有 GSAP、SplitText、easing、duration、stagger 和整体视觉布局。
- 验证结果：
  - `pnpm lint` 通过，仍有既有 8 条 `@next/next/no-img-element` warning；
  - `pnpm build` 通过，仍有既有 Vite chunk size warning；
  - `node --test tests/rendered-html.test.mjs` 通过；
  - 本地浏览器 `http://localhost:3000/` 已验证 Hero 中间帧可见，控制台无 error / warning。
- 备注：
  - 当前运行环境没有可用的 `npm` 命令，因此使用 bundled `pnpm` 和 Node 执行等价验证；
  - `pnpm test` 会因脚本内部调用 `npm run build` 而失败，这属于当前环境命令可用性问题，不是本次动画修复引入。

### 修改内容

- 恢复并调整首页首屏标题动画启动方式。
- 将 Hero 标题 `DIGITAL / Designer` 的 SplitText 字符动画从 `PortfolioMotion` 直接选择 `.split-char` 改为事件驱动：
  - `SplitText` 拆分完成后派发 `splittext:ready`；
  - `PortfolioMotion` 等待 Hero 标题字符生成完成；
  - 开场时间线运行到标题阶段时派发 `portfolio:hero-title-animation`；
  - Hero 标题收到事件后再执行字符进入动画。
- 为 Hero 标题新增统一动画参数：
  - 初始状态：透明、向下偏移、轻微 3D 旋转；
  - 结束状态：恢复可见、归位、旋转归零。
- 优化动画 cleanup：
  - 清理 `requestAnimationFrame`；
  - 移除事件监听；
  - kill 当前 SplitText 动画和 ScrollTrigger；
  - revert GSAP context 和 SplitText 实例。
- 保留 `prefers-reduced-motion: reduce` 降级逻辑，减少动态效果时跳过首屏开场动画。

### 涉及文件

- `app/components/PortfolioMotion.tsx`
  - 新增 Hero SplitText ready 检查；
  - 新增 `splittext:ready` 监听；
  - 将开场时间线中的标题动画改为派发自定义事件；
  - 增加 active 状态、RAF 和 GSAP context 的清理逻辑。
- `app/components/SplitText.tsx`
  - 新增 `startEvent` prop；
  - 新增默认 `from` / `to` 动画参数常量；
  - 在 SplitText 完成拆分后派发 `splittext:ready`；
  - 支持由外部事件触发文字动画；
  - 优化动画和 ScrollTrigger cleanup。
- `app/page.tsx`
  - 新增 Hero 标题动画事件名和动画参数；
  - 为 `DIGITAL` 与 `Designer` 两个 `SplitText` 组件传入 `from`、`to` 和 `startEvent`。
- `PROJECT_HISTORY.md`
  - 已创建项目历史与交接说明文件，记录项目概览、结构、部署、2026-07-26 更新、设计规范和后续开发规则。

### 修改原因

- 之前首屏标题动画依赖 `PortfolioMotion` 直接设置 `.hero-display .split-char`。
- 当 GSAP 开场动画启动时，如果 `SplitText` 尚未完成字体加载和字符拆分，标题字符节点可能还不存在，导致 `DIGITAL / Designer` 动画丢失或显示时机不稳定。
- 新方案让 `PortfolioMotion` 等待 SplitText 准备完成，再按开场时间线统一触发标题动画，避免首屏开场与文字拆分之间的竞态。
- 同时把 Hero 标题动画参数放在 `page.tsx` 中显式传入，方便后续维护首屏标题效果。

### 当前项目状态

- 当前分支为 `main`。
- 首屏动画修复相关代码已提交并推送到 `main`：
  - `c8e86e9 Restore hero entrance animation`；
  - `5cae469 Make hero entrance visible after opener`。
- Vercel 会从 `main` 自动部署上述提交。
- 本次补充日志前，`PROJECT_HISTORY.md` 和 `PROJECT_LOG.md` 为未跟踪文档；后续需要纳入版本控制，保证上线记录随仓库保存。

### 下一步待办事项（已部分过期，见 2026-07-27 状态复核）

- 对当前首屏动画改动运行验证：
  - 当前环境应使用 `pnpm run lint`；
  - 当前环境应使用 `pnpm run build`；
  - 测试需后续单独复核。
- 本地浏览器检查首屏加载和开场动画：
  - 普通模式下 `DIGITAL / Designer` 是否按顺序进入；
  - 刷新页面时标题是否稳定显示；
  - `prefers-reduced-motion: reduce` 下内容是否正常可见；
  - 桌面端与移动端 Hero 排版是否保持稳定。
- 如果验证通过，提交并推送到 `main`，等待 Vercel 自动部署。
- 后续可考虑把当前仍是脚手架内容的 `README.md` 更新为 CHENYNII Portfolio 正式项目说明。

## 2026-08-05 Contact 标题比例上线记录

- 功能提交：`6ca30b8`
- 提交说明：`fix: tune contact heading scale`
- 分支：`main`
- 发布方式：推送到 `origin/main`，按现有规则触发 Vercel 自动部署。
- 本地预览：`http://localhost:3000/`
- 线上域名：`chenynii.cn`

### 本次上线内容

- 仅调整 `app/globals.css` 中 CONTACT 模块标题 `.contact h2` 的桌面端响应式字号比例。
- 将 CONTACT 标题字号从 `clamp(72px,10vw,190px)` 调整为 `clamp(64px,8.4vw,150px)`。
- 保持字体风格、字重和整体章节标题定位不变。
- 不影响 HERO 的 `DIGITAL` 标题，也不调整其他模块标题。

### 字号与视觉层级复核

- 桌面 1440px 实测：
  - `DIGITAL`：`184.32px` / font-weight `770` / letter-spacing `-1.8432px`。
  - 「期待您的联系」修改前：`144px` / font-weight `480` / letter-spacing `-12.24px`。
  - 「期待您的联系」修改后：`120.96px` / font-weight `480` / letter-spacing `-10.2816px`。
- 移动 390px 实测：
  - `DIGITAL`：`91.26px`。
  - 「期待您的联系」：`44px`。
- 修改后 `DIGITAL` 继续作为全站最大视觉标题，CONTACT 标题保持章节标题层级。

### 检查结果

- `git diff --check -- app/globals.css`：通过。
- `npm run build`：通过。
- 已知非新增提醒：Vite chunk size warning、vinext route classification `Unknown`、Node `punycode` deprecation、experimental `glob` 提示。

## 2026-10-10 主题与作品展示更新发布

- 用户明确确认推送至 GitHub origin/main，触发 Vercel 正式上线；沿用现有配置。
- 全站主题更新为 #C0F63E，同步 Hero 素材；保留原有交互。
- SELECTED WORK 删除指定描述，分类更新为「产品 / 体验」「品牌 / 营销」「企业 / 平台」；产品和企业卡片展示图缩小 20%，光晕调整至背景层。
- PROFILE 删除左侧英文名与年龄，生日与中文姓名居中对齐。
- CAPABILITIES 03 使用用户原始图片，完整展示，无额外滤镜。
- CONTACT 移除电话及微信内部重复描边，保留外层边框与发光。
- 验证：npm test（含生产构建）及 2 项测试通过；npm run build:vercel 通过；lint 无错误，保留 8 条既有图片警告和既有构建提示。
- 发布提交标题：feat: refresh portfolio theme and presentation。
- 本记录随功能提交推送 main；部署完成状态以发布后线上检查为准。

### 发布进度补充

- 功能提交 `14c4006`（feat: refresh portfolio theme and presentation）已成功推送 origin/main。
- GitHub CLI 账号授权已验证正常。
- 推送后检查暂未发现该提交的 Vercel deployment/check/status；正式域名仍返回旧版分类。尚不能确认上线完成。
- Vercel 控制台需要登录，待检查仓库连接及自动部署状态。

### 上线确认

- 用户提供的 Vercel chenynii-portfolio 部署截图确认：提交 `14c4006` 状态 Ready，当前 Production，构建耗时 55 秒。
- 正式域名 https://www.chenynii.cn 已返回新版三个项目分类；此次功能更新上线完成。

## 2026-10-11 本地最新版本统一发布

- 发布分支：`main`；沿用 GitHub 推送触发 Vercel 的既有流程。
- 纳入全部本地页面、样式、人物视差调整和 4 张 Heychic 更新图片，保留本地设计、文案及交互。
- 52 个代码引用静态资源均存在且已纳入 Git；未发现遗漏的未跟踪图片。
- `npm run lint`：0 错误、8 条既有图片优化警告；`npm test`（包含 `npm run build`）：2/2 通过；`npm run build:vercel`：通过。保留既有 chunk size、Unknown 路由及 Node 提示。
- 远程 main 与本地 HEAD 一致；无数据库业务、数据迁移或数据覆盖操作。未更改域名、环境变量和部署配置。
- 发布提交标题：`chore: publish latest portfolio updates`。推送及线上验证结果在发布后补记。

### 2026-10-11 上线验证结果

- 内容发布提交：`900ca27a1622faf4489b0c78391192c24ab3b8a9`（`chore: publish latest portfolio updates`），已推送 `origin/main`。
- GitHub 回传两个现有 Vercel 项目均为 `success / Deployment has completed`；正式站项目为 `chenynii-portfolio`。
- 正式网站：https://www.chenynii.cn 。部署详情：https://vercel.com/chen-y-ni-i/chenynii-portfolio/C2YUDXn2DdL7V82dMLeWyKzsJVYc 。
- 52 个代码引用的线上静态资源全部读取成功，SHA-256 与本地一致，包含 4 张新 Heychic 图片。
- 线上浏览器验证：1440px 桌面、820px 平板、390px 手机；三类项目详情可打开和关闭，全部 11 个案例可切换；方向键切换及 Escape 关闭通过；更新后的文案、教育排版和 Heychic 图片已生效；未发现浏览器 console error。
- 已发现且保留的布局问题：390px 手机首页 PROFILE / SELECTED WORK 章节标题区域右缘约 427px，存在约 37px 横向溢出；项目详情自身宽度为 390px。按本次保留现有设计的范围未额外修改此处，不能将手机首页声明为完全无问题。
- 本次验证记录另作纯文档提交；网站代码、图片、域名、环境变量及部署配置不再变更。


## 2026-10-13 工作经历日期修正上线

- 用户授权部署上线；仅发布 PROFILE / EXPERIENCE 中杭州燧人科技的时间修正：`2022.06 — 2024.01` → `2022.06 — 2023.12`。
- 发布提交：`1ea587c`，已推送 `origin/main`；原有本地 `app/globals.css` 手机标题调整未纳入此次提交。
- `npm run build` 与 `npm run build:vercel` 通过；本次修改的 lint 为 0 错误、8 条既有图片警告，2 项测试通过。保留既有构建提示。
- Vercel 两个关联项目均回传 success；正式站 chenynii-portfolio 部署：https://vercel.com/chen-y-ni-i/chenynii-portfolio/8SucDYNxWZmPVtj9JnrXxLhcep9p 。
- https://www.chenynii.cn 正式页面已验证包含新日期且不包含旧日期；未更改部署配置。
- 此发布记录保存在本地，未另行推送纯文档提交。


## 2026-11-09 Heychic 最新案例图片上线

- 用户授权上线，发布提交 `123f5ee` 已推送 `origin/main`。
- 替换 Heychic 四张 WebP 分片并同步尺寸；完整图 2000 × 16764，质量 80，总计 1,065,238 字节，比上一版 2.79 MB 减少约 62%。保留既有比例、布局和懒加载。
- 仅提交 `app/page.tsx` 和对应四张图片；既有本地手机标题 CSS 调整未纳入发布。
- `npm run build`、`npm run build:vercel` 通过；2 项测试通过，lint 0 错误、8 条既有警告。
- 正式项目 chenynii-portfolio 已返回部署 success：https://vercel.com/chen-y-ni-i/chenynii-portfolio/ASZHKhxTekfv83nF6n2Sqrkeb5nK 。
- 正式站 https://www.chenynii.cn 的四张图片均成功获取，逐一验证内容与本地发布文件一致。线上浏览器交互验证遇到加载超时，不能声明线上全交互检查通过；本地三种尺寸验证通过。
- 此发布记录保留在本地，未额外推送纯文档提交。


## 2026-12-03 Cy 图标与职位名称更新

- 发布范围：替换网站图标为确认的 Cy 连字版本，补齐 32/192/512px 图标、180px Apple Touch 图标及 Web Manifest。
- PROFILE / EXPERIENCE：嗨希科技、杭州燧人科技、蘑菇街统一为 `UI / UX 设计师`；2017.01 — 2018.04 职位改为 `设计师`。
- 本地 SSR 与浏览器预览已确认；标准构建及 2 项测试通过，lint 0 错误、8 条既有图片警告。
- 原有未提交的手机标题 CSS 调整不纳入本次发布；保持既有 Vercel 自动部署配置。
- 发布提交 `a0b8820` 已推送至 `origin/main`；两个 Vercel 关联项目均返回 success。
- 正式站 https://www.chenynii.cn 已通过浏览器确认三处 `UI / UX 设计师`、一处 `设计师`，线上 32px Cy 图标可正常显示。
- 部署结果补记保留本地，未额外推送纯文档提交。


## 2026-12-03 平滑纯色 Cy 图标发布

- 使用用户确认的 1024px 平滑纯色母版，重新导出 32/180/192/512px 网站及主屏幕图标。
- 字母内部 #C0F63E、背景 #070A09，仅边缘保留抗锯齿；图标不透明、无预切圆角。
- 图标及 Manifest 引用更新为 cy2，避免旧资源缓存；手机已添加的图标可能需要移除后重新添加。
- 既有本地手机标题 CSS 修改不纳入本次发布。
