# 项目概览

- 项目名称：CHENYNII Portfolio / 陈旖旎个人设计师作品集。
- 技术栈：TypeScript、React 19、Next.js 16 App Router、vinext、Vite、Tailwind CSS 4、手写 CSS、GSAP / ScrollTrigger / SplitText、Motion、OGL / WebGL、Vercel。
- 网站定位：陈旖旎的公开中文个人作品集，用于展示 UI/UX、品牌体验、营销活动、B 端网页与产品设计能力，并提供电话和微信联系入口。
- 当前业务形态：单页作品集加项目详情弹窗，没有实际数据库、登录、表单提交或后端业务状态。

# 当前网站结构

## 首页模块

- `app/layout.tsx` 负责中文 `lang="zh-CN"`、动态 metadata、favicon、Open Graph 与 Twitter Card。
- `app/page.tsx` 是当前主要页面入口，使用 `"use client"`，集中管理首页数据、页面结构、项目详情弹窗状态、案例切换和微信复制反馈。
- 首屏 Hero 包含：
  - 背景人物视觉 `/hero/chenynii-editorial-v2.png`；
  - `DIGITAL / Designer` 大标题；
  - 年份、设计方向、滚动引导和首屏 CTA；
  - `PortfolioMotion` 驱动的开场动画和首屏进入动效；
  - `SplitText` 驱动的文字拆分动画。
- 关于模块包含个人照片、姓名、出生年月、教育信息、联系方式、个人简介、工作经历时间线、教育经历和工具列表。
- 优势模块包含 4 张能力卡片：跨业务设计经验、端到端产品能力、设计体系建设、业务价值意识。

## 项目展示模块

- 项目展示由 `projects` 数据驱动，目前分为 3 个主项目方向：
  - 体验 / 界面；
  - 营销 / 运营；
  - B 端 / 网页。
- 项目卡片使用 `TiltedCard`、`SpecularFrame` 和自定义 CSS 组合，实现倾斜、边框高光和视觉封面。
- 项目区还包含 `work-manifesto` 与 `work-orbit` 两个品牌表达卡片，强调产品、体验、品牌和系统能力。

## 项目详情页

- 当前没有独立路由形式的项目详情页，项目详情以首页内的 modal 弹窗呈现。
- 弹窗支持：
  - 项目标题、项目职责、项目成就、标签；
  - 单图和多图长图展示；
  - 案例 tab 切换；
  - ArrowLeft、ArrowRight、Home、End 键盘切换；
  - Escape 关闭；
  - 打开时锁定 body 滚动；
  - 移动端案例导航置顶和内容对齐。

## 联系模块

- 联系模块位于首页底部 `#contact`。
- 包含动态绿色背景、联系标题、说明文案、电话链接和微信复制按钮。
- 电话使用 `tel:15988806213`。
- 微信号为 `chenynii`，复制成功后显示反馈文案。

## 其他重要页面和文件

- `app/globals.css`：全站主要视觉、响应式、动画和覆盖规则集中处。文件中存在多段历史追加样式，修改前必须搜索同一选择器的全部定义。
- `app/components/PortfolioMotion.tsx`：GSAP 开场动画、分区滚动动效、桌面端图片视差。
- `app/components/SplitText.tsx`：GSAP SplitText 封装，支持滚动触发和事件触发两种文字动画。
- `app/components/ColorBends.tsx`：OGL / WebGL 流动背景。
- `app/components/MagicBento.tsx`：卡片聚光、粒子和点击效果。
- `app/components/SpecularFrame.tsx`：卡片边框高光。
- `app/components/LineSidebar.tsx` 与 `LineSidebar.css`：项目详情案例切换侧边栏。
- `vercel.json`：Vercel 使用 `framework: null`，安装命令为 `npm ci`，构建命令为 `npm run build:vercel`。
- `.openai/hosting.json`：保留 OpenAI Sites 项目标识，当前 `d1` 和 `r2` 均为 `null`。
- `worker/index.ts`、`vite.config.ts`：仍保留 Cloudflare / vinext 本地运行和 Sites 相关配置，但当前上线规则以 Vercel 为主。

# 当前部署状态

- 当前分支：`main`。
- Git 远端：`https://github.com/hn402324919-a11y/my-personal-website.git`。
- 2026-07-26 已完成 Vercel 部署配置修复，`vercel.json` 当前指向 vinext / Vite 构建方式，不使用 Next.js framework preset。
- Vercel 构建命令：`npm run build:vercel`。
- Vercel 安装命令：`npm ci`。
- 已绑定自定义域名：`chenynii.cn`。
- Vercel 会从 `main` 分支自动部署新提交。
- 最新待上线修改：首页首屏 opening sequence 加载体验优化，以及 Contact/MagicBento 动画生命周期副作用修复。
- 本次推送后，Vercel 会从 `main` 自动部署首屏加载优化：Opening 不再等待 Hero SplitText 准备完成，约 `1.7s` 完成品牌开场并进入 Hero；Section ScrollTrigger 在 Opening 完成后初始化，Contact/MagicBento 继续保留原有绿色边框、发光和 hover 效果。

# 2026-08-05 更新记录

## 首页首屏加载与动画生命周期修复

- Opening 阶段只负责品牌开场、进度线、遮罩退场和 Hero 进入触发。
- Hero 在 Opening 期间初始化，不再反向阻塞 Opening。
- Section ScrollTrigger 在 Opening 完成后统一初始化，避免提前写入后续模块的 transform / autoAlpha 状态。
- Contact/MagicBento 在 Contact section 进入视口后接管卡片出场与 hover 效果，动画结束后清理 `transform` 和 `will-change`。
- CSS opening fallback 负责 JS 慢启动时的首屏兜底，避免首次访问长时间停在黑色 Opening 页面。
- `.motion-ready` 的可见性兜底已收窄到 Hero，不再覆盖 Contact、Profile、Strengths 或其他 section。
- 动画生命周期架构已归档到 `docs/animation-lifecycle.md`，后续修改 Opening、Hero、Section Reveal、Contact/MagicBento/SpecularFrame 前应先对照该文档。

## Contact 联系卡片动画对齐

- Contact 模块两个联系方式卡片已接入与 Strengths 模块四张能力卡片相同的 `PortfolioMotion` cards reveal。
- Contact 卡片不再使用独立 `data-reveal="fade"`，避免同时生硬 fade-in。
- Contact 的 motion selector 收窄为 `.contact-actions > .magic-bento-card`，只让电话和微信两张真实卡片参与 stagger，内部 spotlight 层不再参与出场节奏。
- Contact 的 `MagicBento` hover 参数已与 Strengths 对齐，共享 spotlight、magnetism 和 particles 的 hover motion language。
- 本次未修改 Contact 的尺寸、布局、颜色、边框、文案或联系方式。

# 2026-08-04 更新记录

## 首页作品集 PDF / 长图导出工作流

- 新增 `scripts/generate-portfolio-assets.mjs`，用于从本地运行中的首页生成可交付的完整页面长图和单页 PDF。
- 脚本默认读取 `http://localhost:3001/`，也支持通过第一个命令行参数传入其他本地预览地址。
- 导出流程会：
  - 等待页面图片和字体加载完成；
  - 滚动整页触发懒加载内容；
  - 在截图前隐藏 opening sequence、滚动条和光标；
  - 强制已揭示内容进入最终可见状态；
  - 输出 `portfolio-homepage.png`；
  - 基于该 PNG 生成 `portfolio-homepage.pdf`。
- 当前导出产物仅本地保留，不纳入 Git 或线上站点：
  - `portfolio-homepage.png`：`2880 x 11980`；
  - `portfolio-homepage.pdf`：1 页 PDF；
  - `tmp/pdfs/portfolio-homepage-render.png`：PDF 渲染校验图。
- `.gitignore` 与 `.vercelignore` 已排除首页导出的 PDF、PNG 和 PDF 渲染校验图，避免它们更新到 `https://www.chenynii.cn`。
- 该工作流不影响线上运行逻辑，也不改变 Vercel 部署规则；推送到 `main` 后仍由 Vercel 自动部署代码与文档变更。
- 注意：脚本当前依赖本机 Codex runtime 中的 Playwright 与 `pdf-lib` 路径，迁移到其他机器或 CI 前需要调整为项目级依赖或确认 runtime 路径存在。

# 2026-07-28 更新记录

## 桌面端项目模块排版优化

- 调整 `app/globals.css` 中 `min-width:1101px` 的项目网格行高关系。
- 使用第 1 行和第 3 行的响应式平均值，让左上跨行项目卡片与右下跨行营销项目卡片高度一致，同时保持项目模块总高度不变。
- 左下绿色圆形视觉卡片和「B 端 / 网页」卡片随第 3 行同步变矮，保留原有列宽、间距、圆角和 grid 布局逻辑。
- 优化绿色 `DESIGN POSITION / 09Y` 模块桌面端主标题排版：
  - 标题增加响应式宽度上限；
  - 桌面端隐藏原强制换行；
  - 英文文案、字体、字号、字重、行高风格和移动端样式保持不变。
- 功能提交：`9461395 fix: tune desktop project layout`。
- 验证：`pnpm run lint`、`pnpm run build`、`pnpm test` 均通过，保留既有图片优化 warning、chunk size warning 和 vinext route classification 提示。

# 2026-07-26 更新记录

## 上线与部署

- 新增并调整 Vercel 部署配置：
  - 早期提交添加 Vercel 配置；
  - 随后修复配置冲突；
  - 最终改为 vinext SSR 在 Vercel 上构建部署；
  - `vercel.json` 使用 `framework: null`、`npm ci`、`npm run build:vercel`。
- 更新 `vite.config.ts`，在 Vercel / `NITRO_PRESET=vercel` 构建环境下启用 Nitro Vite 插件。
- 添加 `.vercelignore`，减少无关文件进入 Vercel 构建上下文。
- 域名 `chenynii.cn` 已绑定到 Vercel 并上线。
- `AGENTS.md` 增加部署规则：本项目部署在 Vercel，推送前必须运行 `npm run build`，代码变更后提交并推送到 `main`。

## 首页首屏动画恢复 / 调整

- `PortfolioMotion` 恢复并强化首屏开场动画流程：
  - 开场遮罩文字进入；
  - 开场横线展开；
  - 上下遮罩面板退场；
  - Hero 人像缩放回落；
  - 导航、kicker、年份、设计方向、底部信息依次进入。
- 首屏标题动画改为等待 `SplitText` 完成字符拆分后再启动，避免 `DIGITAL / Designer` 在字符尚未生成时错过 GSAP 动画。
- `SplitText` 增加 `startEvent` 支持，Hero 标题通过 `portfolio:hero-title-animation` 事件统一开启动画。
- `SplitText` 在完成拆分后派发 `splittext:ready` 事件，供 `PortfolioMotion` 判断首屏标题是否已经准备完成。
- 所有新增动画逻辑保留 `prefers-reduced-motion: reduce` 降级：减少动态效果时跳过开场动效并显示内容。
- 进一步修复开场遮罩层覆盖问题：
  - `.opening-sequence` 背景改为透明，避免上下遮罩退场后仍用整屏黑底盖住 Hero；
  - Hero 进入时间线调整到遮罩退场后的可见阶段；
  - `DIGITAL / Designer`、顶部信息、年份、右侧设计方向、描述和 CTA 按钮现在会在首屏画面中可见地依次进入。

## Hero 区域排版优化

- 调整 `hero-display` 标题字重、字号、行高和字距，使 `DIGITAL / Designer` 更接近作品集的编辑式视觉。
- 优化 Hero 区域右侧设计方向列表和底部 CTA 的对齐关系。
- 桌面端增加 `--hero-right-align`，统一 `Designer`、右侧 disciplines 和底部按钮组的右对齐参考。

## Designer 文字间距调整

- 收紧 `Designer` 的字号比例、右边距、字距和横向缩放。
- 移动端单独设置 `Designer` 的间距和缩放，避免与桌面端排版互相影响。
- 保持 `DIGITAL` 与 `Designer` 在桌面端形成左 / 右错位构图，在移动端保持可读和不溢出。

## 桌面端右对齐规则优化

- 在 `@media(min-width:1101px)` 下独立处理桌面端 Hero 右侧对齐。
- `hero-disciplines` 改为右对齐文字，并与 Hero 底部按钮组共享右侧偏移变量。
- 该规则只影响桌面宽屏，不应扩大到平板和移动端。

## 移动端项目详情字号和行高调整

- 修复移动端项目详情标题换行问题。
- 移动端 modal 标题与页面 section 标题使用一致的字号、字重、字距和行高规则。
- 限制移动端标题、拆分字符和行容器的最大宽度，避免长中文标题被挤压或横向溢出。
- 移动端项目详情布局调整为更适合小屏阅读的单列结构，案例导航置顶，长图内容保持宽度和行距稳定。

## 联系模块文字显示问题修复

- 修复移动端联系标题“期待您的联系。”拆字后显示、换行和标点溢出问题。
- 联系标题在移动端改用更稳的字号、字重、行高和宽度限制。
- 对 SplitText 生成的 word / char 元素补充显示规则，避免中文字符被异常裁切。
- 保持联系模块绿色动态背景和卡片高光，但移动端降低排版冲突风险。

## 字体与依赖调整

- 移除外部字体依赖，减少外部资源加载风险。
- `layout.tsx` 不再引入 `next/font` 的 Geist 配置，页面字体回落到 CSS 中的系统字体栈。
- `globals.css` 同步调整字体变量和 font-family 规则。

## 其他今天完成的修复

- 修复能力卡片 hover 高光覆盖层对齐问题，涉及 `SpecularFrame`、`app/page.tsx` 和 CSS。
- 修复桌面端项目卡片分类标签位置：`体验 / 界面`、`营销 / 运营`、`B 端 / 网页` 从图片区域右上角移动到左上角，移动端保持右上角现状。
- 根据本地预览注释进一步精确锚定项目卡片分类标签：桌面端 `.card-top` 显式取消右侧锚点，确保文案距卡片左侧保持 `24px`。
- 优化首次进入网站的 loading 页面：绿色光晕改为不被顶层容器裁切的柔和扩散层，`CHENYNII` 与 `PORTFOLIO · 2017—2026` 保持左侧锚点和左对齐。
- 修复 loading 优化后的回归：恢复底部进度条可见宽度，并将 loading 文字组改为 flex 纵向布局，让主标题和副标题共享同一左侧基准线。
- 恢复满意版首页开屏动画作为当前稳定基准，同时保留项目分类标签左上角定位；移动端项目标签现在与 PC 端一致锚定左上角。
- 优化移动端 opening sequence 开屏文字排版：收紧 `PORTFOLIO · 2017—2026` 字距，保持年份单行显示，并增加标题、年份和底部横线之间的呼吸感；桌面端样式不变。
- 对齐移动端顶部导航左右安全距离：`.nav` 与 `.nav.is-fixed` 在移动端使用 `var(--shell)`，与个人信息卡片和正文内容保持一致；导航圆角、背景、按钮尺寸和桌面端样式不变。
- 修复移动端滚动到第二屏后左上角露出绿色“跳到主要内容”按钮的问题：`.skip` 默认改为视觉裁剪隐藏，触屏普通 focus 状态保持隐藏，键盘可见焦点仍可显示并跳转到 `#content`。
- 项目详情切换逻辑中，案例切换后会尝试将当前案例内容滚动到合适位置，移动端会把 sticky 案例导航高度计入偏移。
- 更新测试文件以适配 Vercel SSR 构建产物路径，但 `PROJECT.md` 仍记录当前测试基线并非完全可用。
- 仓库中同时存在 `package-lock.json` 和 `pnpm-lock.yaml`。今天既有 npm 锁文件更新，也出现过 pnpm 锁文件更新；后续依赖调整必须明确使用哪一种包管理器。

# 当前设计规范

## 字体规则

- 全站默认字体使用 CSS 中的 `--sans`，并回落到 `"PingFang SC"`、`"Microsoft YaHei"`、sans-serif。
- 等宽信息、年份、标签、eyebrow、导航品牌等使用 `--mono` 或 monospace 回落。
- Hero 大标题使用大字号、低行高、接近编辑排版的字重与紧凑构图。
- 中文正文保持较高可读性，重要段落使用更大的字号和稳定行高。
- 不要随意恢复外部字体依赖，除非明确评估加载、授权和部署影响。

## 间距规则

- 页面主体使用 `--shell` 控制内容宽度。
- 大 section 默认保持较大的上下留白，桌面端强调作品集的呼吸感。
- 项目卡片、优势卡片和联系卡片使用明确 gap 与固定高度 / 最小高度，避免 hover、动画和图片加载导致布局跳动。
- `app/globals.css` 中存在后置覆盖规则，修改间距前必须搜索同一选择器的所有定义。

## 桌面端和移动端区别

- 桌面端：
  - Hero 使用强编辑式构图；
  - `DIGITAL` 左对齐，`Designer` 右对齐；
  - 右侧 disciplines 和底部按钮组使用统一右侧参考；
  - 项目网格为复杂多列布局；
  - 项目详情案例导航在左侧，内容在右侧；
  - 部分图片启用视差和裁切展开动效。
- 移动端：
  - Hero 高度、人物图位置、标题字号、`Designer` 缩放和行距单独设置；
  - 项目展示改为纵向排序；
  - 项目详情使用单列布局，案例导航置顶；
  - 联系标题与项目详情标题有专门的换行和裁切保护；
  - hover 聚光效果在触屏设备上降级。

## 动画使用方式

- 首屏和滚动动效主要由 `PortfolioMotion` 与 GSAP 控制。
- 文本拆分动画由 `SplitText` 控制，Hero 标题使用事件触发，普通 section 标题使用 ScrollTrigger。
- 背景流动效果由 `ColorBends` / OGL / WebGL 控制。
- 卡片 hover、倾斜、高光和粒子由 `TiltedCard`、`SpecularFrame`、`MagicBento` 分工实现。
- 所有新增动画必须尊重 `prefers-reduced-motion: reduce`。
- hover 和 pointer 特效必须考虑触屏设备，不要假设移动端支持 hover。
- Effect 中创建的事件监听器、requestAnimationFrame、Observer、GSAP context、Canvas 和 WebGL context 必须 cleanup。

## 不应该随意修改的设计原则

- 不要擅自改写陈旖旎的履历、联系方式、项目成果、品牌名称或作品图片。
- 不要替换或删除作品图片，除非任务明确要求并同步更新全部引用。
- 保持深色背景、荧光绿色强调、编辑式 Hero、大图项目展示和克制的科技感。
- 不要把局部修复变成整页重写。
- 不要继续在 `globals.css` 末尾追加新的“最终覆盖”补丁；触碰重复样式时应优先合并和清理。
- 不要启用 D1、R2、ChatGPT Auth、登录、表单或后端状态，除非任务明确要求。
- 不要把 Vercel 的 framework preset 改成 Next.js，除非项目结构和构建方式已经明确改变。

# 后续开发规则

- 修改前先阅读本文件、`PROJECT.md` 和 `AGENTS.md`。
- 修改前运行 `git status --short`，确认并保护用户或其他 Codex 已有改动。
- 优先保持现有设计语言：深色底、绿色强调、编辑式排版、项目长图展示、细粒度动效。
- 桌面端修改不要影响移动端；改桌面规则时优先放在桌面断点中验证。
- 移动端修改不要影响桌面端；改移动端规则时优先放在移动端断点中验证。
- 修改 Hero 前必须同时检查：
  - 首屏加载；
  - 开场动画；
  - `DIGITAL / Designer` 拆字动画；
  - 桌面右对齐；
  - 移动端标题不溢出。
- 修改项目数据或项目详情前必须检查：
  - 项目卡片编号和 key；
  - 案例 tab 的 activeIndex；
  - ArrowLeft、ArrowRight、Home、End；
  - `role="tablist"`、`role="tab"`、`role="tabpanel"`；
  - 单图和多图长图路径；
  - Escape 关闭和 body 滚动锁定。
- 修改联系模块前必须检查：
  - 电话链接；
  - 微信复制反馈；
  - 联系标题拆字和标点显示；
  - 桌面与移动端背景动效。
- 修改部署配置前必须检查：
  - `vercel.json`；
  - `package.json` scripts；
  - `vite.config.ts` 的 Vercel / Nitro 分支；
  - `npm run build`；
  - 自定义域名和 Vercel 自动部署规则。
- 每次更新上线后必须记录：
  - 更新日期；
  - commit hash 和提交标题；
  - 是否已 push 到 `main`；
  - Vercel 自动部署状态或触发情况；
  - 本次修改摘要；
  - 本次验证命令和已知 warning / failure。
- 代码变更后按项目规则至少运行：
  - `npm run lint`；
  - `npm run build`；
  - `npm test`。
- 如果基线仍有失败，交付时必须区分已有问题和本次新增问题。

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
