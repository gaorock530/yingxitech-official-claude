# 影袭网络 | Yingxi Tech Official Site

> **Agent-Powered Enterprise Evolution** / **智能体驱动企业进化**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![i18n](https://img.shields.io/badge/i18n-zh_|_en-06b6d4)](https://next-intl.dev)

![Homepage](yingxitech-homepage.png)

## 项目简介 / Overview

影袭网络（Yingxi Tech）官方企业网站，以 AI Agent 技术为核心，展示公司品牌形象、核心能力、产品矩阵与技术实力。支持中英双语，采用暗色主题与品牌红色调。

- **6 个核心页面**：首页、关于我们、产品中心、AI Agent、新闻动态、联系我们
- **全栈 AI Agent 叙事**：从基础设施到垂直行业应用
- **零 JS 动画依赖**：全部使用 GPU 加速的 CSS 动画

## 性能 / Performance

全站 CSS-only 动画，零 JavaScript 动画库依赖，在合成器线程运行不阻塞主线程。

| 指标 | 值 | 说明 |
|------|----|------|
| LCP | 610ms | Largest Contentful Paint（生产环境） |
| CLS | 0.00 | 零累积布局偏移 |
| 强制回流 | 150ms | 仅框架开销，无可归因的业务代码 |
| 首屏 JS | ~580KB | 未压缩，含 framework + next-intl |
| 静态资源 | ~800KB | 全站构建输出 |

### 架构决策

- **GSAP/ScrollTrigger → CSS @keyframes**：ScrollTrigger.refresh() 造成 371ms 强制回流，Lighthouse 性能评分仅 54 分。迁移为 IntersectionObserver + CSS 动画后，可归因强制回流降至零，评分大幅提升。
- **next/dynamic 代码分割**：首页四段内容（Products、Tech、News、Contact）按需加载，减少首屏 JS 体积 ~40%。
- **Canvas 粒子系统**：IntersectionObserver 离屏暂停 + visibilitychange 切换 + 网格预渲染到离屏 Canvas

## 快速开始 / Getting Started

### 前置要求

- Node.js 18+
- npm 9+

### 安装与运行

```bash
# 安装依赖
npm install

# 开发模式（Turbopack HMR）
npm run dev

# 生产构建
npm run build

# 启动生产服务
npm start
```

开发服务器默认运行在 [http://localhost:3000](http://localhost:3000)。

### 语言与路由

| 语言 | URL 模式 | 示例 |
|------|---------|------|
| 中文（默认） | 无前缀 | `/about` |
| English | `/en` 前缀 | `/en/about` |

默认语言为中文（`zh`），使用 `as-needed` 前缀策略。

## 项目结构 / Project Structure

```
src/
├── app/
│   ├── layout.tsx              # 根布局（html, metadata, globals.css）
│   ├── globals.css              # 设计令牌 + 动画 + 工具类
│   └── [locale]/
│       ├── layout.tsx           # 语言布局（NextIntlClientProvider, Navbar, Footer）
│       ├── page.tsx             # 首页（组合所有 section）
│       ├── about/page.tsx       # 关于我们
│       ├── products/page.tsx    # 产品中心
│       ├── agent/page.tsx       # AI Agent
│       ├── news/page.tsx        # 新闻动态
│       ├── contact/page.tsx     # 联系我们
│       ├── privacy/page.tsx     # 隐私政策
│       └── terms/page.tsx       # 服务条款
├── components/
│   ├── effects/                 # 效果组件
│   │   ├── ScrollReveal.tsx     # 滚动渐显（IntersectionObserver + CSS）
│   │   └── GlassCard.tsx        # 毛玻璃卡片
│   ├── layout/                  # 布局组件
│   │   ├── Navbar.tsx           # 导航栏（IntersectionObserver 监控滚动）
│   │   └── Footer.tsx           # 页脚
│   ├── sections/                # 页面段落
│   │   ├── hero/HeroSection.tsx           # 首屏（Canvas 粒子 + 网格背景）
│   │   ├── capabilities/CapabilitiesSection.tsx  # 核心能力（4 卡片）
│   │   ├── products/ProductsSection.tsx   # 产品矩阵（5 卡片）
│   │   │   └── ProductCard.tsx
│   │   ├── tech/TechSection.tsx           # 技术亮点（orbit 动画）
│   │   ├── news/NewsPreviewSection.tsx    # 新闻预览
│   │   └── contact/ContactCTA.tsx         # 联系 CTA
│   └── ui/                     # UI 原子
│       ├── Link.tsx            # next/link 封装
│       ├── LocaleSwitcher.tsx  # 语言切换
│       └── LocaleSync.tsx      # lang 属性同步
├── i18n/
│   ├── routing.ts              # 语言路由定义
│   ├── request.ts              # 消息加载
│   └── messages/
│       ├── zh.json             # 中文翻译
│       └── en.json             # English translations
├── proxy.ts                    # next-intl 中间件（Next.js 16 proxy 约定）
├── data/                       # 数据模块（预留）
├── hooks/                      # 自定义 Hooks（预留）
└── lib/                        # 工具库（预留）
```

## 页面路由 / Routes

| 路由 | 页面 | 特点 |
|------|------|------|
| `/` | 首页 | 动态导入 4 个 section，Canvas 粒子背景 |
| `/about` | 关于我们 | Vision/Mission/Story/Team |
| `/products` | 产品中心 | 五大产品线（2 个即将推出） |
| `/agent` | AI Agent | 核心能力展示 |
| `/news` | 新闻动态 | 文章列表（含摘要） |
| `/contact` | 联系我们 | 表单 + 公司信息 |
| `/privacy` | 隐私政策 | 静态内容 |
| `/terms` | 服务条款 | 静态内容 |

## 组件架构 / Components

### ScrollReveal

滚动触发渐显动画，基于 IntersectionObserver + CSS transition，零强制回流。

```tsx
<ScrollReveal direction="up" delay={0.1} duration={0.5}>
  <YourContent />
</ScrollReveal>
```

| Props | 类型 | 默认值 | 说明 |
|-------|------|--------|------|
| `direction` | `"up" \| "down" \| "left" \| "right"` | `"up"` | 动画方向 |
| `delay` | `number` | `0` | 延迟（秒） |
| `duration` | `number` | `0.5` | 持续时间（秒） |
| `className` | `string` | — | 自定义 class |

### GlassCard

毛玻璃效果卡片，hover 时上浮 + 缩放。

```tsx
<GlassCard hover={true} className="h-full">
  <YourContent />
</GlassCard>
```

### Link

`next/link` 的封装，默认 `transition-colors`。

```tsx
<Link href="/products">探索产品</Link>
```

## 国际化 / i18n

基于 [next-intl](https://next-intl.dev) v4，支持中文（`zh`）和英文（`en`）。

### 配置一览

| 文件 | 作用 |
|------|------|
| `src/i18n/routing.ts` | 定义语言列表、默认语言、前缀策略 |
| `src/i18n/request.ts` | 按请求动态加载语言包 |
| `src/i18n/messages/{locale}.json` | 翻译文件（嵌套命名空间） |
| `src/proxy.ts` | next-intl 中间件（语言检测 + Cookie + URL 重写） |
| `src/components/ui/LocaleSync.tsx` | 客户端同步 `<html lang>` 属性 |

### 添加新语言

1. 在 `src/i18n/routing.ts` 的 `locales` 数组中添加语言代码
2. 在 `src/i18n/messages/` 下创建对应的 JSON 文件
3. 所有组件中使用 `useTranslations()` 的文本自动翻译

## 设计系统 / Design System

### 颜色

| Token | 值 | 用途 |
|-------|----|------|
| `--color-brand-red` | `#E11A1A` | 主品牌色、CTA 按钮 |
| `--color-brand-red-light` | `#FF2D2D` | Hover 状态 |
| `--color-surface-darkest` | `#050505` | 页面背景 |
| `--color-surface-dark` | `#0A0A0A` | 次级背景 |
| `--color-surface-mid` | `#111111` | 卡片背景 |
| `--color-surface-light` | `#1A1A1A` | Hover 背景 |
| `--color-surface-glass` | `rgba(255,255,255,0.04)` | 毛玻璃效果 |
| `--color-text-primary` | `#FFFFFF` | 正文 |
| `--color-text-secondary` | `#A0A0A0` | 次级文本 |
| `--color-text-muted` | `#666666` | 辅助文本 |
| `--color-border-default` | `rgba(255,255,255,0.08)` | 边框 |

### 字体

| Token | 字体栈 |
|-------|--------|
| `--font-sans` | Inter, SF Pro Display, system-ui |
| `--font-mono` | JetBrains Mono, SF Mono, Fira Code |

### 动画 / @keyframes

| 动画名称 | 用途 | 时长 |
|----------|------|------|
| `hero-content-in` | Hero 标题入场 | 1s |
| `hero-badge-in` | Hero badge 入场 | 0.6s |
| `scroll-indicator-bounce` | 滚动提示弹跳 | 1s 循环 |
| `navbar-in` | 导航栏入场 | 0.6s |
| `mobile-menu-in` / `mobile-menu-out` | 移动菜单开/关 | 0.2s |
| `orbit-rotate-*` | 技术亮点轨道旋转 | 20-40s 循环 |
| `orbit-pulse` | 轨道中心脉冲 | 1s 循环 |
| `orbit-dot-*` | 轨道点旋转 | 4-7s 循环 |

### 缓动函数

| Token | 值 |
|-------|----|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-out-quint` | `cubic-bezier(0.22, 1, 0.36, 1)` |

## 部署 / Deployment

```bash
npm run build   # 输出到 .next/
npm start       # Node.js 生产服务器，默认端口 3000
```

支持以下平台（零配置）：
- **Vercel**：自动识别 Next.js 框架
- **任意 Node.js 服务器**：`npm start`
- **Docker**：使用官方 Next.js Dockerfile 模板

无需环境变量，全部内容来自静态 i18n JSON 文件。

> **提示**：`src/proxy.ts` 是 Next.js 16 的新中间件命名约定。如果部署到较旧版本，需重命名为 `middleware.ts`。

## 已知限制 / Known Limitations

- **联系表单**：当前为前端模拟提交（展示 UI），未接入后端 API。在生产部署前需接入邮件服务或 API 端点。
- **新闻数据**：文章内容内联在组件中。如需频繁更新，建议迁移到 CMS 或 Markdown 文件。
- **SEO 图片**：当前缺少 `og:image` 社交分享预览图。建议添加 1200×630 的品牌图片。
- **结构化数据**：尚未添加 Organization JSON-LD schema markup，计划后续补充。

## License

Copyright © 2026 影袭网络技术有限公司. All rights reserved.
