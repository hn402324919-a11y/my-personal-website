"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import SplitText from "./components/SplitText";
import TiltedCard from "./components/TiltedCard";
import PortfolioMotion from "./components/PortfolioMotion";
import MagicBento from "./components/MagicBento";
import ColorBends from "./components/ColorBends";
import SpecularFrame from "./components/SpecularFrame";
import LineSidebar from "./components/LineSidebar";

type Project = {
  id: string;
  key: string;
  category: string;
  title: string;
  subtitle: string;
  cover: string;
  intro: string;
  role: string;
  achievement?: string;
  tags: string[];
  cases: { label: string; src: string | string[]; alt: string; focus?: number }[];
};

const projects: Project[] = [
  {
    id: "experience",
    key: "1",
    category: "产品 / 体验",
    title: "多端产品与体验设计",
    subtitle: "品牌体验升级 × Web3 聚合资产平台 × 品牌定制小程序",
    cover: "/optimized/work/card-3-cover.webp",
    intro:
      "涵盖品牌官网、钱包与交易 App、电商小程序，针对品牌展示、资产管理与商品购买等不同场景，梳理信息结构与操作流程，完成交互、UI 设计及开发落地跟进。",
    role:
      "独立负责金融行业、女装行业等全站设计，为提升界面美观与用户体验，独立完成方案输出到项目落地工作，并与各方团队保持紧密协作，高效协调资源分配。",
    achievement:
      "完成 Heychic 官网初建与后续品牌升级改版；完成 AScoin 钱包、理财、社交聊天等 10 项功能的全链路界面设计；完成小 CK 整个电商小程序的 UI 设计与落地跟进。",
    tags: ["UX STRATEGY", "APP UI", "DESIGN SYSTEM"],
    cases: [
      {
        label: "Heychic 品牌体验升级",
        src: [
          "/work/project-heychic-part-01.webp",
          "/work/project-heychic-part-02.webp",
          "/work/project-heychic-part-03.webp",
          "/work/project-heychic-part-04.webp",
        ],
        alt: "Heychic 品牌体验升级设计全案",
      },
      {
        label: "AScoin 区块链交易平台",
        src: [
          "/work/project-3-part-01.webp",
          "/work/project-3-part-02.webp",
          "/work/project-3-part-03.webp",
          "/work/project-3-part-04.webp",
          "/work/project-3-part-05.webp",
          "/work/project-3-part-06.webp",
          "/work/project-3-part-07.webp",
          "/work/project-3-part-08.webp",
        ],
        alt: "AScoin 区块链交易平台设计全案",
      },
      {
        label: "小 CK 小程序商城方案",
        src: [
          "/work/project-4-part-01.webp",
          "/work/project-4-part-02.webp",
          "/work/project-4-part-03.webp",
          "/work/project-4-part-04.webp",
          "/work/project-4-part-05.webp",
        ],
        alt: "CHARLES & KEITH 小程序商城设计全案",
      },
    ],
  },
  {
    id: "campaign",
    key: "2",
    category: "品牌 / 营销",
    title: "品牌营销与互动设计",
    subtitle: "伊利及旗下品牌 × 5 款营销互动游戏",
    cover: "/optimized/work/card-5-cover.webp",
    intro:
      "围绕品牌日常运营与节日营销需求，将活动机制转化为清晰的互动界面和统一的视觉表达。",
    role:
      "根据运营与品牌需求，完成互动小游戏、小程序 Banner、活动专题页、社群海报及线下宣传物料设计，配合不同营销节点推进交付。",
    achievement:
      "独立负责小 CK 整个电商小程序的 UI 设计；完成 40+ 种独立营销玩法的 UI 页面设计；独立负责 5 款伊利及旗下品牌营销互动小游戏的设计。",
    tags: ["CAMPAIGN", "H5 GAME", "VISUAL DESIGN"],
    cases: [
      {
        label: "伊利冬奥新春拉新促活",
        src: [
          "/work/project-campaign-01-winter-olympics-part-01.webp",
          "/work/project-campaign-01-winter-olympics-part-02.webp",
          "/work/project-campaign-01-winter-olympics-part-03.webp",
          "/work/project-campaign-01-winter-olympics-part-04.webp",
        ],
        alt: "伊利冬奥新春拉新促活设计",
      },
      { label: "伊利植选扫码抽奖活动", src: "/work/project-campaign-02-zhixuan.webp", alt: "伊利植选扫码抽奖活动设计" },
      { label: "伊利拉新抽红包活动", src: "/work/project-campaign-03-red-packet.webp", alt: "伊利拉新抽红包活动设计" },
      {
        label: "伊利 QQ 星亲子打卡",
        src: [
          "/work/project-campaign-04-qq-star-part-01.webp",
          "/work/project-campaign-04-qq-star-part-02.webp",
          "/work/project-campaign-04-qq-star-part-03.webp",
          "/work/project-campaign-04-qq-star-part-04.webp",
        ],
        alt: "伊利 QQ 星亲子打卡设计",
      },
      { label: "日常UI及运营海报", src: "/work/project-campaign-05-daily-ui.webp", alt: "日常 UI 及运营海报合集" },
    ],
  },
  {
    id: "enterprise",
    key: "3",
    category: "企业 / 平台",
    title: "企业与品牌官网设计",
    subtitle: "数字增长服务平台 × 企业官网体系",
    cover: "/optimized/work/card-9-cover.webp",
    intro:
      "结合企业与品牌的业务需求，组织官网内容、视觉表达与交互动效，支持品牌及产品信息展示。",
    role:
      "参与项目前期沟通，对接品牌负责人，根据业务需求与品牌定位制定设计方案；与研发团队协作制定交互动效方案，跟进开发实现与设计还原。",
    achievement:
      "独立设计的 ESD 官网获得“亚洲网页设计奖”；为比亚迪电子项目输出设计方案，助力公司达成项目合作。",
    tags: ["B2B WEB", "INFORMATION ARCHITECTURE", "WEB UI"],
    cases: [
      { label: "锐鲨企业官网", src: "/work/project-9.webp", alt: "锐鲨企业官网设计" },
      {
        label: "比亚迪电子官网设计方案",
        src: [
          "/work/project-byd-electronics-01.webp",
          "/work/project-byd-electronics-02.webp",
          "/work/project-byd-electronics-03.webp",
        ],
        alt: "比亚迪电子官网设计方案",
      },
      {
        label: "ESD 音响官网",
        src: [
          "/work/project-esd-audio-part-01.webp",
          "/work/project-esd-audio-part-02.webp",
          "/work/project-esd-audio-part-03.webp",
          "/work/project-esd-audio-part-04.webp",
        ],
        alt: "ESD 音响官网设计全案",
      },
    ],
  },
];

const jobs = [
  ["2024.02-2026.06", "嗨希科技", "UI / UX 设计师", "产品体验与设计体系建设"],
  ["2022.06 — 2023.12", "杭州燧人科技", "UI / UX 设计师", "复杂产品体验与视觉设计"],
  ["2018.07 — 2022.05", "蘑菇街", "UI / UX 设计师", "电商、营销与品牌体验"],
  ["2017.01 — 2018.04", "杭州博采网络科技股份有限公司", "设计师", "企业官网与数字产品设计"],
];

const strengths = [
  { number: "01", title: "跨业务设计经验", text: "拥有 9 年互联网产品设计经验，覆盖 B 端平台、企业管理系统、官网、电商与运营活动等多个业务方向。", visual: "collage" },
  { number: "02", title: "端到端产品能力", text: "具备完整的需求分析、用户研究与信息架构能力，可独立完成从需求到上线的全流程设计。", visual: "flow" },
  { number: "03", title: "设计体系建设", text: "具有设计规范建设经验，能够沉淀组件库、提升设计效率，并降低研发沟通成本。", visual: "system" },
  { number: "04", title: "业务价值意识", text: "站在业务目标角度进行设计，通过体验优化推动转化率、效率与品牌价值提升。", visual: "value" },
];

const orbitCopy = "PRODUCT · BRAND · SYSTEM · EXPERIENCE · ";
const heroTitleAnimationEvent = "portfolio:hero-title-animation";
const heroTitleFrom = { opacity: 0, yPercent: 145, rotateX: -34, transformOrigin: "50% 100%" };
const heroTitleTo = { opacity: 1, yPercent: 0, rotateX: 0 };

function ProjectVisual({ item }: { item: Project }) {
  if (item.id === "experience") {
    return (
      <div className="project-composite experience-composite" aria-hidden="true">
        <div className="project-device-group">
          <div className="experience-phone-empty"><span /></div>
          <div className="laptop laptop-front"><span className="laptop-screen" /></div>
        </div>
      </div>
    );
  }

  if (item.id === "campaign") {
    return (
      <div className="project-composite campaign-composite" aria-hidden="true">
        <span className="campaign-tile tile-left" />
        <span className="campaign-tile tile-right" />
        <div className="campaign-phone"><span className="campaign-screen" /></div>
      </div>
    );
  }

  if (item.id === "enterprise") {
    return (
      <div className="project-composite enterprise-composite" aria-hidden="true">
        <div className="project-device-group">
          <div className="enterprise-monitor"><span className="enterprise-screen" /></div>
        </div>
      </div>
    );
  }

  return <img src={item.cover} alt="" />;
}

function StrengthVisual({ type }: { type: string }) {
  if (type === "collage") {
    return (
      <div className="strength-visual visual-collage" aria-hidden="true">
        <div className="collage-group">
          <img className="collage-a" src="/optimized/work/card-3-cover.webp" alt="" />
          <img className="collage-b" src="/optimized/work/card-5-cover.webp" alt="" />
          <img className="collage-c" src="/optimized/work/project-esd-audio-collage.webp" alt="" />
        </div>
      </div>
    );
  }

  if (type === "flow") {
    return (
      <div className="strength-visual visual-flow" aria-hidden="true">
        <div className="flow-frame">
          <span><b>01</b>洞察</span><span><b>02</b>架构</span><span><b>03</b>视觉</span><span><b>04</b>落地</span>
          <i className="flow-line" />
        </div>
      </div>
    );
  }

  if (type === "system") {
    return (
      <div className="strength-visual visual-system" aria-hidden="true">
        <img src="/work/strength-design-system-green.png" alt="" />
      </div>
    );
  }

  return (
    <div className="strength-visual visual-value" aria-hidden="true">
      <div className="value-orbit">
        <i className="value-ring ring-one" /><i className="value-ring ring-two" /><i className="value-ring ring-three" />
        <b>业务目标</b>
        <span className="value-node node-one">体验</span><span className="value-node node-two">效率</span>
        <span className="value-node node-three">转化</span><span className="value-node node-four">品牌</span>
      </div>
    </div>
  );
}

const tools = ["Figma", "Sketch", "Photoshop", "Illustrator", "After Effects", "ChatGPT", "Codex", "Figma AI"];
const backgroundColors = ["#C0F63E"];
const getCaseSources = (src: string | string[]) => Array.isArray(src) ? src : [src];
const initialCaseImageCount = 2;
const caseImageDimensions: Record<string, { width: number; height: number }> = {
  "/work/project-heychic-part-01.webp": { width: 2000, height: 4191 },
  "/work/project-heychic-part-02.webp": { width: 2000, height: 4191 },
  "/work/project-heychic-part-03.webp": { width: 2000, height: 4191 },
  "/work/project-heychic-part-04.webp": { width: 2000, height: 4191 },
  "/work/project-3-part-01.webp": { width: 1600, height: 4868 },
  "/work/project-3-part-02.webp": { width: 1600, height: 4869 },
  "/work/project-3-part-03.webp": { width: 1600, height: 4868 },
  "/work/project-3-part-04.webp": { width: 1600, height: 4869 },
  "/work/project-3-part-05.webp": { width: 1600, height: 4868 },
  "/work/project-3-part-06.webp": { width: 1600, height: 4868 },
  "/work/project-3-part-07.webp": { width: 1600, height: 4869 },
  "/work/project-3-part-08.webp": { width: 1600, height: 4868 },
  "/work/project-4-part-01.webp": { width: 1600, height: 4179 },
  "/work/project-4-part-02.webp": { width: 1600, height: 4178 },
  "/work/project-4-part-03.webp": { width: 1600, height: 4179 },
  "/work/project-4-part-04.webp": { width: 1600, height: 4178 },
  "/work/project-4-part-05.webp": { width: 1600, height: 4179 },
  "/work/project-campaign-01-winter-olympics-part-01.webp": { width: 1600, height: 4508 },
  "/work/project-campaign-01-winter-olympics-part-02.webp": { width: 1600, height: 4508 },
  "/work/project-campaign-01-winter-olympics-part-03.webp": { width: 1600, height: 4508 },
  "/work/project-campaign-01-winter-olympics-part-04.webp": { width: 1600, height: 4508 },
  "/work/project-campaign-04-qq-star-part-01.webp": { width: 2560, height: 3673 },
  "/work/project-campaign-04-qq-star-part-02.webp": { width: 2560, height: 3673 },
  "/work/project-campaign-04-qq-star-part-03.webp": { width: 2560, height: 3673 },
  "/work/project-campaign-04-qq-star-part-04.webp": { width: 2560, height: 3672 },
  "/work/project-byd-electronics-01.webp": { width: 1920, height: 1820 },
  "/work/project-byd-electronics-02.webp": { width: 1920, height: 3109 },
  "/work/project-byd-electronics-03.webp": { width: 1920, height: 5640 },
  "/work/project-esd-audio-part-01.webp": { width: 1400, height: 4780 },
  "/work/project-esd-audio-part-02.webp": { width: 1400, height: 4780 },
  "/work/project-esd-audio-part-03.webp": { width: 1400, height: 4780 },
  "/work/project-esd-audio-part-04.webp": { width: 1400, height: 4780 },
};
const isSlicedCaseSources = (src: string | string[]) => {
  const sources = getCaseSources(src);

  return sources.length > 1 && sources.every((source) => /-part-\d+\.webp$/.test(source));
};
const getInitialCaseImageIndexes = (count: number) => new Set(
  Array.from({ length: Math.min(count, initialCaseImageCount) }, (_, index) => index),
);

function CaseGallery({ project, activeCase, scrollRootRef }: { project: Project; activeCase: number; scrollRootRef: RefObject<HTMLDivElement | null> }) {
  const caseItem = project.cases[activeCase];
  const sources = getCaseSources(caseItem.src);
  const isProgressive = sources.length > initialCaseImageCount;
  const [loadedImageIndexes, setLoadedImageIndexes] = useState(() => getInitialCaseImageIndexes(sources.length));
  const placeholderRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!isProgressive) return;
    if (!("IntersectionObserver" in window)) {
      const fallback = window.setTimeout(() => {
        setLoadedImageIndexes(new Set(sources.map((_, index) => index)));
      }, 0);

      return () => window.clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setLoadedImageIndexes((current) => {
          let next: Set<number> | null = null;

          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const imageIndex = Number((entry.target as HTMLElement).dataset.caseImageIndex);
            if (!Number.isInteger(imageIndex) || current.has(imageIndex)) return;

            next ??= new Set(current);
            next.add(imageIndex);
            observer.unobserve(entry.target);
          });

          return next ?? current;
        });
      },
      { root: scrollRootRef.current, rootMargin: "900px 0px", threshold: 0.01 },
    );

    placeholderRefs.current.forEach((placeholder, imageIndex) => {
      if (placeholder && !loadedImageIndexes.has(imageIndex)) observer.observe(placeholder);
    });

    return () => observer.disconnect();
  }, [isProgressive, loadedImageIndexes, scrollRootRef, sources]);

  return (
    <div
      className={`gallery ${isSlicedCaseSources(caseItem.src) ? "is-sliced" : ""}`}
      id="active-project-case"
      role="tabpanel"
      aria-labelledby={`case-tab-${project.id}-${activeCase}`}
    >
      {sources.map((src, imageIndex) => {
        const isLoaded = loadedImageIndexes.has(imageIndex) || !isProgressive;
        const dimensions = caseImageDimensions[src];

        return (
          <figure key={`${caseItem.label}-${src}`}>
            {isLoaded ? (
              <img
                src={src}
                alt={`${caseItem.alt}${sources.length > 1 ? ` ${imageIndex + 1}` : ""}`}
                loading={imageIndex < initialCaseImageCount ? "eager" : "lazy"}
                width={dimensions?.width}
                height={dimensions?.height}
              />
            ) : (
              <span
                className="case-image-placeholder"
                data-case-image-index={imageIndex}
                ref={(node) => {
                  placeholderRefs.current[imageIndex] = node;
                }}
                style={{
                  aspectRatio: dimensions ? `${dimensions.width} / ${dimensions.height}` : "4 / 3",
                }}
              />
            )}
            <figcaption>
              {caseItem.label}{sources.length > 1 ? ` · ${String(imageIndex + 1).padStart(2, "0")}` : ""} / {caseItem.alt}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [fixed, setFixed] = useState(false);
  const [contactActive, setContactActive] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [activeCase, setActiveCase] = useState(0);
  const [caseMotion, setCaseMotion] = useState(false);
  const [copied, setCopied] = useState(false);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const caseNavRef = useRef<HTMLDivElement>(null);
  const caseStageRef = useRef<HTMLDivElement>(null);
  const shouldAlignCaseRef = useRef(false);

  const alignActiveCase = useCallback(() => {
    const scroller = modalScrollRef.current;
    const stage = caseStageRef.current;
    if (!scroller || !stage) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    const navigationHeight = isMobile ? (caseNavRef.current?.getBoundingClientRect().height ?? 0) : 0;
    const topOffset = isMobile ? navigationHeight + 4 : 28;
    const nextScrollTop = scroller.scrollTop + stageRect.top - scrollerRect.top - topOffset;

    scroller.scrollTop = Math.max(0, nextScrollTop);
  }, []);

  useLayoutEffect(() => {
    if (!project || !shouldAlignCaseRef.current) return;
    shouldAlignCaseRef.current = false;
    alignActiveCase();
  }, [activeCase, project, alignActiveCase]);

  useEffect(() => {
    const update = () => setFixed(window.scrollY > window.innerHeight * 0.78);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactActive(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!revealItems.length) return;

    root.classList.add("reveal-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return () => root.classList.remove("reveal-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    if (!project) return;
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setProject(null);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", escape);
    };
  }, [project]);

  const copyWechat = async () => {
    await navigator.clipboard.writeText("chenynii");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const openProject = (item: Project) => {
    setCaseMotion(false);
    setActiveCase(0);
    setProject(item);
  };

  const selectCase = (index: number) => {
    if (index === activeCase) return;
    shouldAlignCaseRef.current = true;
    setCaseMotion(true);
    setActiveCase(index);
  };

  const handleCaseKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = project ? project.cases.length - 1 : 0;
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = index === lastIndex ? 0 : index + 1;
    if (event.key === "ArrowLeft") nextIndex = index === 0 ? lastIndex : index - 1;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = lastIndex;
    if (nextIndex === index) return;

    event.preventDefault();
    selectCase(nextIndex);
    const buttons = event.currentTarget
      .closest('[role="tablist"]')
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[nextIndex]?.focus();
  };

  return (
    <main>
      <PortfolioMotion />
      <div className="site-bends">
        <ColorBends
          colors={backgroundColors}
          rotation={112}
          autoRotate={0.35}
          speed={0.13}
          scale={1.15}
          frequency={0.86}
          warpStrength={0.74}
          mouseInfluence={0.22}
          parallax={0.18}
          noise={0.045}
          iterations={2}
          intensity={1.02}
          bandWidth={5.4}
          transparent
        />
      </div>
      <a className="skip" href="#content">跳到主要内容</a>
      <nav className={`nav ${fixed ? "is-fixed" : ""}`} aria-label="主导航">
        <a className="brand" href="#top" aria-label="回到首页">CHENYNII<i /></a>
        <div className="navlinks">
          <a href="#about">关于</a><a href="#work">作品</a><a href="#strengths">优势</a>
        </div>
        <a className="btn btn-sm" href="#contact">联系我 <span>↗</span></a>
      </nav>

      <header className="hero" id="top">
        <div className="hero-portrait" aria-hidden="true">
          <img
            src="/optimized/hero/chenynii-editorial-desktop.webp"
            srcSet="/optimized/hero/chenynii-editorial-mobile.webp 760w, /optimized/hero/chenynii-editorial-desktop.webp 1440w"
            sizes="100vw"
            alt=""
            fetchPriority="high"
          />
        </div>
        <div className="veil" />
        <div className="hero-content shell">
          <div className="hero-kickers" aria-hidden="true" data-reveal="fade">
            <p>CHENYNII PORTFOLIO<br />SELECTED WORK · 2017—2026</p>
            <p>UI / UX DESIGN<br />BRAND EXPERIENCE</p>
            <p>HANGZHOU, CN<br />AVAILABLE FOR CONTACT</p>
          </div>
          <div className="hero-editorial">
            <p className="hero-index" aria-hidden="true">2017-2026</p>
            <h1 className="hero-display" aria-label="Digital Designer">
              <SplitText
                tag="span"
                className="hero-digital"
                text="DIGITAL"
                delay={42}
                duration={0.72}
                rootMargin="0px"
                from={heroTitleFrom}
                to={heroTitleTo}
                startEvent={heroTitleAnimationEvent}
              />
              <SplitText
                tag="span"
                className="hero-designer"
                text="Designer"
                delay={40}
                duration={0.72}
                rootMargin="0px"
                textAlign="right"
                from={heroTitleFrom}
                to={heroTitleTo}
                startEvent={heroTitleAnimationEvent}
              />
            </h1>
            <div className="hero-disciplines" aria-hidden="true" data-reveal="right" data-reveal-order="1">
              <span>UI/UX DESIGN</span>
              <span>PRODUCT EXPERIENCE</span>
              <span>BRAND IDENTITY</span>
              <span>DESIGN SYSTEM</span>
            </div>
          </div>
          <div className="hero-lower" data-reveal data-reveal-order="2">
            <p>为复杂产品建立秩序，<br />为品牌创造可感知的价值。</p>
            <div><a className="btn" href="#work">查看精选作品 <span>↓</span></a><a className="text-link" href="#about">了解我的经历 ↘</a></div>
          </div>
        </div>
        <div className="hero-meta shell" aria-hidden="true" data-reveal="fade" data-reveal-order="3"><span>CHENYNII © 2026</span><span>SCROLL TO EXPLORE</span><span>30°16&apos;N · 120°12&apos;E</span></div>
      </header>

      <div id="content">
        <section className="about section shell" id="about">
          <div className="heading"><p className="eyebrow" data-reveal="fade">PROFILE / EXPERIENCE</p><SplitText tag="h2" text={"设计不是装饰，\n而是解决问题的方式。"} /></div>
          <div className="about-layout">
            <aside className="id-card" data-reveal="left">
              <div className="portrait">
                <img src="/optimized/profile/chenynii-photo-720.webp" alt="陈旖旎个人照片" />
              </div>
              <div className="id-name">
                <div><strong>陈旖旎</strong></div>
                <div className="id-birth"><b>1995年12月</b></div>
              </div>
              <div className="id-row"><span>杭州电子科技大学</span><span>产品设计</span></div>
              <div className="id-row"><a href="tel:15988806213">159 8880 6213 ↗</a><button onClick={copyWechat}>{copied ? "微信已复制" : "微信 · chenynii"}</button></div>
            </aside>
            <div>
              <p className="lead" data-reveal="right">我是一名兼具产品思维与品牌意识的设计师。过去 9 年，我持续在复杂业务中寻找清晰路径，将用户需求、商业目标与视觉表达连接起来。</p>
              <div className="timeline">
                {jobs.map(([period, company, role, detail], index) => (
                  <article key={period} data-reveal data-reveal-order={index + 1}><p>{period}</p><div><h3>{company}</h3><span>{detail}</span></div><strong>{role}</strong></article>
                ))}
              </div>
              <div className="subrow education-row" data-reveal><p className="eyebrow">EDUCATION<br /><span className="education-period">2013—2017</span></p><div><h3>杭州电子科技大学 · 产品设计</h3><p>学院文艺部学生会 · 科技创新奖 · 优秀毕业设计</p></div></div>
              <div className="subrow" data-reveal data-reveal-order="1"><p className="eyebrow">SELECTED TOOLS</p><div className="chips">{tools.map((x) => <span key={x}>{x}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="shell">
            <div className="heading split"><div><p className="eyebrow" data-reveal="fade">SELECTED WORK</p><SplitText tag="h2" text={"项目不是画面合集，\n而是一段完整的推演。"} /></div><p data-reveal="right">从产品体验到品牌活动，再到企业服务平台。<br />点击卡片，查看完整项目长图与设计说明。</p></div>
            <div className="project-grid">
              {projects.map((item) => (
                <TiltedCard className={item.id} key={item.id} rotateAmplitude={4.5} scaleOnHover={1.012}>
                  <button className="project-card" data-reveal="scale" data-reveal-order={item.key} onClick={() => openProject(item)} aria-label={`查看${item.category}项目详情`}>
                    <SpecularFrame radius={5} proximity={220} intensity={1.35} />
                    <ProjectVisual item={item} /><span className="shade" />
                    <span className="card-top"><span>{item.category}</span></span>
                    <span className="card-copy"><small>{item.subtitle}</small></span>
                    <span className="card-open">打开项目 ↗</span>
                  </button>
                </TiltedCard>
              ))}
              <a className="work-manifesto" href="#strengths" data-reveal="scale" data-reveal-order="2">
                <SpecularFrame radius={5} proximity={220} intensity={1.2} />
                <span className="manifesto-kicker">DESIGN POSITION / 09Y</span>
                <h3>Building clarity for complex<br className="manifesto-mobile-break" /> products,<br className="manifesto-desktop-break" /> creating value <em>years ahead.</em></h3>
                <span className="manifesto-foot">PRODUCT × EXPERIENCE × BRAND <b>↗</b></span>
              </a>
              <article className="work-orbit" data-reveal="scale" data-reveal-order="3">
                <SpecularFrame radius={5} proximity={220} intensity={1.2} />
                <div className="orbit-mark" aria-label="Product, Brand, System, Experience">
                  <div className="orbit-copy" aria-hidden="true">
                    {[...orbitCopy].map((letter, index) => (
                      <span
                        key={`${letter}-${index}`}
                        style={{ "--orbit-angle": `${index * (360 / orbitCopy.length)}deg` } as CSSProperties}
                      >
                        {letter === " " ? "\u00A0" : letter}
                      </span>
                    ))}
                  </div>
                  <div className="orbit-globe" aria-hidden="true" />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="strengths section shell" id="strengths">
          <div className="heading split"><div><p className="eyebrow" data-reveal="fade">WHY ME / CAPABILITIES</p><SplitText tag="h2" text={"从一张界面，\n看到完整业务。"} /></div><p data-reveal="right">不止交付视觉稿，也关注问题如何被定义、<br />方案如何落地，以及价值如何被验证。</p></div>
          <MagicBento className="strength-grid" spotlightRadius={320} particleCount={6}>
            {strengths.map((item, index) => <div className={`strength-card-shell strength-${item.number}`} key={item.number}><SpecularFrame radius={14} className="strength-hover-cover" coverParent /><article data-reveal="scale" data-reveal-order={index + 1}><span className="strength-index">{item.number}</span><StrengthVisual type={item.visual} /><div className="strength-copy"><h3>{item.title}</h3><p>{item.text}</p></div></article></div>)}
          </MagicBento>
        </section>

        <section className={`contact ${contactActive ? "is-active" : ""}`} id="contact">
          <div className="contact-flow">
            <ColorBends
              colors={backgroundColors}
              rotation={18}
              autoRotate={0.55}
              speed={0.18}
              scale={1.08}
              frequency={0.78}
              warpStrength={0.92}
              mouseInfluence={0.16}
              parallax={0.12}
              noise={0.035}
              iterations={2}
              intensity={0.92}
              bandWidth={5}
              transparent
            />
          </div>
          <div className="grid" />
          <div className="contact-content shell">
            <p className="eyebrow" data-reveal="fade">OPEN FOR A CONVERSATION</p>
            <h2><SplitText tag="span" text="期待您的联系" /><SplitText tag="span" className="split-accent" text="。" delay={0} /></h2>
            <p data-reveal data-reveal-order="1">如果你正在寻找一位理解产品、业务与品牌的设计伙伴，我们可以从一次对话开始。</p>
            <MagicBento className="contact-actions" spotlightRadius={320} particleCount={6}>
              <a href="tel:15988806213"><span className="contact-label">电话</span><strong>159 8880 6213</strong><i>↗</i></a>
              <button onClick={copyWechat}><span className="contact-label">微信</span><strong>{copied ? "已复制 chenynii" : "chenynii"}</strong><i>↗</i></button>
            </MagicBento>
          </div>
          <footer className="shell" data-reveal="fade" data-reveal-order="4"><span>CHENYNII · UI / BRAND DESIGNER</span><span>UI × BRAND × EXPERIENCE</span><span>© 2026 ALL RIGHTS RESERVED</span></footer>
        </section>
      </div>

      {project && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-scroll" ref={modalScrollRef}>
            <button className="close" onClick={() => setProject(null)} aria-label="关闭项目详情"><SpecularFrame radius={14} /><span>关闭</span> ×</button>
            <header className="modal-head shell">
              <p className="eyebrow">PROJECT {project.key} / {project.category}</p><SplitText tag="h2" id="modal-title" text={project.title} rootMargin="0px" /><p className="modal-intro">{project.intro}</p>
              <div className="modal-meta"><div><span>项目职责</span><p>{project.role}</p></div>{project.achievement && <div><span>项目成就</span><p>{project.achievement.split("；").map((item, index, items) => <Fragment key={item}>{index > 0 && <br />}• {item}{index < items.length - 1 ? "；" : ""}</Fragment>)}</p></div>}</div>
              <div className="tags">{project.tags.map((x) => <span key={x}>{x}</span>)}</div>
            </header>
            <div className="case-study-layout shell" data-motion={caseMotion ? "on" : "off"}>
              <div className="project-case-nav" ref={caseNavRef}>
                <LineSidebar
                  className="project-case-sidebar"
                  items={project.cases.map((item) => item.label)}
                  activeIndex={activeCase}
                  ariaLabel={`${project.title}案例切换`}
                  panelId="active-project-case"
                  tabIdPrefix={`case-tab-${project.id}`}
                  motionEnabled={caseMotion}
                  accentColor="#C0F63E"
                  textColor="#929b96"
                  markerColor="#33423b"
                  proximityRadius={110}
                  maxShift={18}
                  markerLength={52}
                  markerGap={12}
                  tickScale={0.25}
                  itemGap={14}
                  fontSize={0.96}
                  smoothing={90}
                  onItemClick={selectCase}
                  onItemKeyDown={handleCaseKeyDown}
                />
              </div>
              <div className="case-stage" ref={caseStageRef}>
                <CaseGallery
                  key={`${project.id}-${activeCase}`}
                  project={project}
                  activeCase={activeCase}
                  scrollRootRef={modalScrollRef}
                />
              </div>
            </div>
            <div className="modal-end shell"><span>END OF PROJECT</span><button onClick={() => setProject(null)}>返回精选作品 ↑</button></div>
          </div>
        </div>
      )}
    </main>
  );
}
