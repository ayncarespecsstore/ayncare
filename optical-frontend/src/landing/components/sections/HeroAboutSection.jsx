import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Eye,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/utils/cn";

const SPRING_CONFIG = { stiffness: 85, damping: 22, mass: 0.6 };

const STORY_CONTENT = {
  all: {
    showFounder: true,
    eyebrow: "Optics India · Est. 1996",
    eyebrowFull: "The Optics India Heritage — Since 1996",
    mobileBody: (
      <>
        Founded in 1996 by <strong>A.S. Anwar Basha</strong>, Optics India has grown through
        decades of dedicated lens crafting. At <strong>AYN CARE</strong>, we pair this heritage
        with modern optometry and bespoke styling.
      </>
    ),
  },
  "optics-india": {
    showFounder: true,
    eyebrow: "Optics India · Since 1996",
    eyebrowFull: "The Optics India Heritage — Since 1996",
    mobileBody: (
      <>
        <strong>Optics India</strong> was founded in 1996 by <strong>A.S. Anwar Basha</strong>,
        dedicated to quality eyewear and precision optical craft in Tiruvannamalai.
      </>
    ),
  },
  "ayn-care": {
    showFounder: false,
    eyebrow: "AYN CARE – Eye Clinic & Opticals",
    eyebrowFull: "AYN CARE – Eye Clinic & Opticals",
    mobileBody: (
      <>
        At <strong>AYN CARE</strong>, we carry forward this esteemed heritage with modern clinical
        optometry, comprehensive 12-step corneal vision tests, and personalized optical styling.
      </>
    ),
  },
};

const EDITORIAL_CARDS = [
  {
    src: "/assets/images/founder_anwar_basha.jpg",
    alt: "A.S. Anwar Basha — Founder of Optics India & Ayn Care",
    badge: "Founder · Est. 1996",
    badgeClassName: "bg-sky-500/90 text-white",
    title: "A.S. Anwar Basha",
    subtitle: "Founder, Optics India & AYN Care",
    objectPosition: "center 42%",
    overlayClassName: "bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent",
  },
  {
    src: "/assets/images/hero_tryon_model_navy.jpg",
    alt: "Client styled with optical frames at Ayn Care",
    badge: "Clinical Eyeglasses",
    badgeClassName: "bg-white/90 text-slate-900",
    title: "Precision Optical Care",
    subtitle: null,
    objectPosition: "center center",
    overlayClassName: "bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-black/10",
  },
];

function measureRelativeCenter(dockEl, layerEl) {
  if (!dockEl || !layerEl) return null;
  const dockRect = dockEl.getBoundingClientRect();
  const layerRect = layerEl.getBoundingClientRect();
  if (!dockRect.width && !dockRect.height) return null;
  return {
    x: Math.round(dockRect.left + dockRect.width / 2 - (layerRect.left + layerRect.width / 2)),
    y: Math.round(dockRect.top + dockRect.height / 2 - (layerRect.top + layerRect.height / 2)),
  };
}

function EditorialPhotoCard({ card, compact = false }) {
  return (
    <div
      className={cn(
        "editorial-photo-card",
        compact ? "h-[108px] sm:h-[136px] rounded-2xl" : "aspect-[16/11]",
      )}
    >
      <Image
        src={card.src}
        alt={card.alt}
        fill
        sizes={compact ? "(max-width: 1023px) 46vw, 360px" : "360px"}
        className="object-cover transition duration-700 hover:scale-105"
        style={{ objectPosition: card.objectPosition }}
      />
      <div className={cn("absolute inset-0", card.overlayClassName)} />
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 flex items-end justify-between",
          compact ? "p-2.5 sm:p-3.5" : "p-4 sm:p-5",
        )}
      >
        <div className="min-w-0">
          <span
            className={cn(
              "inline-block rounded-full font-bold uppercase tracking-wider shadow-sm backdrop-blur-md",
              compact ? "px-2 py-0.5 text-[0.44rem] sm:text-[0.48rem]" : "px-2.5 py-0.5 text-[0.48rem]",
              card.badgeClassName,
            )}
          >
            {card.badge}
          </span>
          <p
            className={cn(
              "mt-1 font-serif leading-tight text-white font-normal",
              compact ? "text-[0.82rem] sm:text-base" : "text-lg truncate",
            )}
          >
            {card.title}
          </p>
          {!compact && card.subtitle ? (
            <p className="text-[0.66rem] text-slate-300 font-sans mt-0.5">{card.subtitle}</p>
          ) : null}
        </div>
        <span
          className={cn(
            "grid place-items-center rounded-full bg-white/20 text-white backdrop-blur-md shrink-0",
            compact ? "size-5.5 sm:size-6.5" : "size-7",
          )}
        >
          <ArrowUpRight className={compact ? "size-3" : "size-3.5"} />
        </span>
      </div>
    </div>
  );
}

export function HeroAboutSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const { setAppointmentOpen } = useStore();
  const trackRef = useRef(null);
  const heroLayerRef = useRef(null);
  const heroDockRef = useRef(null);
  const aboutLayerRef = useRef(null);
  const aboutContentRef = useRef(null);
  const mobileDockRef = useRef(null);
  const desktopDockRef = useRef(null);

  const [activeStoryTab, setActiveStoryTab] = useState("all");
  const [viewportWidth, setViewportWidth] = useState(1024);
  const [heroOffset, setHeroOffset] = useState({ x: 0, y: 145 });
  const [aboutOffset, setAboutOffset] = useState({ x: 42, y: 0 });
  const [mobileBottomPull, setMobileBottomPull] = useState(null);

  useEffect(() => {
    const updateMeasurements = () => {
      const width = window.innerWidth;
      setViewportWidth(width);
      const desktop = width >= 1024;

      const measuredHero = measureRelativeCenter(heroDockRef.current, heroLayerRef.current);
      if (measuredHero) {
        setHeroOffset(measuredHero);
      } else {
        setHeroOffset({ x: 0, y: desktop ? 155 : 130 });
      }

      const activeAboutDock = desktop ? desktopDockRef.current : mobileDockRef.current;
      const measuredAbout = measureRelativeCenter(activeAboutDock, aboutLayerRef.current);
      if (measuredAbout) {
        setAboutOffset(measuredAbout);
      } else {
        setAboutOffset({
          x: desktop ? 42 : Math.round(width / 2 - 52),
          y: desktop ? 0 : -40,
        });
      }

      if (!desktop && aboutLayerRef.current && aboutContentRef.current) {
        const layerRect = aboutLayerRef.current.getBoundingClientRect();
        const contentRect = aboutContentRef.current.getBoundingClientRect();
        const contentBottomFromTop = contentRect.bottom - layerRect.top;
        const deadBottomSpace = Math.max(0, layerRect.height - contentBottomFromTop);
        setMobileBottomPull(-Math.max(0, Math.round(deadBottomSpace - 10)));
      } else {
        setMobileBottomPull(null);
      }
    };

    updateMeasurements();
    const rafId = window.requestAnimationFrame(updateMeasurements);

    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateMeasurements);
      if (heroLayerRef.current) observer.observe(heroLayerRef.current);
      if (aboutLayerRef.current) observer.observe(aboutLayerRef.current);
      if (aboutContentRef.current) observer.observe(aboutContentRef.current);
      if (mobileDockRef.current) observer.observe(mobileDockRef.current);
      if (desktopDockRef.current) observer.observe(desktopDockRef.current);
    }

    window.addEventListener("resize", updateMeasurements, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [activeStoryTab]);

  /* =========================================================================
     CONTINUOUS SCROLL TRACKING ACROSS HERO & ABOUT US
     progress 0.00 -> Hero resting at top
     progress 0.10 - 0.46 -> Downward flight & 90deg rotation phase
     progress 0.46 - 0.85 -> About section docked & fully interactive
     progress 0.85 - 1.00 -> Unpins and exits into BrandLoop / Catalog
     ========================================================================= */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  /* -------------------------------------------------------------------------
     1. SUNGLASSES KINEMATICS (Single Persistent 3D Object)
     ------------------------------------------------------------------------- */
  const rawRotate = useTransform(
    scrollYProgress,
    [0.10, 0.46],
    reduceMotion ? [90, 90] : [0, 90],
  );
  const smoothRotate = useSpring(rawRotate, SPRING_CONFIG);

  const rawY = useTransform(
    scrollYProgress,
    [0.10, 0.46],
    reduceMotion ? [aboutOffset.y, aboutOffset.y] : [heroOffset.y, aboutOffset.y],
  );
  const smoothY = useSpring(rawY, SPRING_CONFIG);

  const rawX = useTransform(
    scrollYProgress,
    [0.12, 0.46],
    reduceMotion ? [aboutOffset.x, aboutOffset.x] : [heroOffset.x, aboutOffset.x],
  );
  const smoothX = useSpring(rawX, SPRING_CONFIG);

  const targetScale =
    viewportWidth >= 1024
      ? 0.88
      : viewportWidth >= 768
        ? 0.40
        : viewportWidth >= 640
          ? 0.46
          : 0.56;

  const rawScale = useTransform(
    scrollYProgress,
    [0.10, 0.46],
    reduceMotion ? [targetScale, targetScale] : [1.0, targetScale],
  );
  const smoothScale = useSpring(rawScale, SPRING_CONFIG);

  /* -------------------------------------------------------------------------
     2. CONTENT CROSS-FADE CHOREOGRAPHY
     ------------------------------------------------------------------------- */
  const heroOpacity = useTransform(scrollYProgress, [0.08, 0.28], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0.08, 0.28], [0, -45]);
  const heroPointerEvents = useTransform(scrollYProgress, (p) => (p > 0.24 ? "none" : "auto"));

  const aboutOpacity = useTransform(scrollYProgress, [0.28, 0.50], [0, 1]);
  const aboutY = useTransform(scrollYProgress, [0.28, 0.50], [36, 0]);
  const aboutPointerEvents = useTransform(scrollYProgress, (p) => (p < 0.35 ? "none" : "auto"));

  const horizontalShadow = useTransform(scrollYProgress, [0.12, 0.36], [1, 0]);
  const verticalShadow = useTransform(scrollYProgress, [0.24, 0.48], [0, 1]);

  /* -------------------------------------------------------------------------
     3. 3D POINTER PARALLAX TILT (Interactive micro-physics)
     ------------------------------------------------------------------------- */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerY, { stiffness: 120, damping: 18, mass: 0.4 });
  const tiltY = useSpring(pointerX, { stiffness: 120, damping: 18, mass: 0.4 });

  function handlePointerMove(e) {
    if (reduceMotion) return;
    const { innerWidth, innerHeight } = window;
    pointerX.set((e.clientX / innerWidth - 0.5) * 14);
    tiltX.set(-(e.clientY / innerHeight - 0.5) * 12);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    tiltX.set(0);
  }

  const activeStory = STORY_CONTENT[activeStoryTab];

  return (
    <div
      ref={trackRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={mobileBottomPull !== null ? { marginBottom: `${mobileBottomPull}px` } : undefined}
      className="hero-about-wrapper relative min-h-[180svh] lg:min-h-[215vh] bg-[#eaf4fa] text-slate-900"
    >
      {/* Anchor targets for navbar links */}
      <div id="home" className="absolute top-0 left-0 h-1 w-1 pointer-events-none" />
      <div id="about" className="absolute top-[28%] lg:top-[30%] left-0 h-1 w-1 pointer-events-none" />

      <style>{`
        .hero-about-stage {
          background: radial-gradient(circle at 65% 42%, #c4e9fb 0%, #daf0fd 28%, #eaf4fa 65%, #f2f8fc 100%);
        }
        .hero-ambient-orb {
          position: absolute;
          width: 32rem;
          height: 32rem;
          border-radius: 50%;
          background: radial-gradient(circle at center, rgba(162, 222, 252, 0.95) 0%, rgba(193, 235, 254, 0.45) 50%, transparent 72%);
          filter: blur(34px);
          pointer-events: none;
          z-index: 1;
        }
        @media (max-width: 768px) {
          .hero-ambient-orb {
            width: 20rem;
            height: 20rem;
            filter: blur(22px);
          }
        }
        .btn-luxe-dark {
          background-color: #0d1522;
          color: #ffffff;
          box-shadow: 0 10px 24px -6px rgba(13, 21, 34, 0.35);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, background-color 0.28s ease;
        }
        .btn-luxe-dark:hover {
          background-color: #1e293b;
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -6px rgba(13, 21, 34, 0.45);
        }
        .btn-luxe-outline {
          background-color: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.45);
          color: #1e293b;
          box-shadow: 0 4px 14px -3px rgba(15, 23, 42, 0.05);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, background-color 0.28s ease;
        }
        .btn-luxe-outline:hover {
          background-color: #ffffff;
          border-color: #94a3b8;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px -4px rgba(15, 23, 42, 0.08);
        }
        .editorial-photo-card {
          position: relative;
          overflow: hidden;
          border-radius: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.85);
          box-shadow: 0 16px 38px -12px rgba(15, 23, 42, 0.14);
          background-color: #ffffff;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
        }
        .editorial-photo-card:hover {
          transform: translateY(-4px) scale(1.015);
          box-shadow: 0 26px 55px -12px rgba(15, 23, 42, 0.22);
        }
      `}</style>

      {/* =====================================================================
          STICKY VIEWPORT STAGE
         ===================================================================== */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden hero-about-stage flex items-center justify-center">
        {/* Soft Ambient Cyan Backlight Orb */}
        <div className="hero-ambient-orb top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* ===================================================================
            LAYER 1: HERO VIEW (Dissolves & floats upward on scroll)
           =================================================================== */}
        <motion.div
          ref={heroLayerRef}
          style={{
            opacity: heroOpacity,
            y: heroY,
            pointerEvents: heroPointerEvents,
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center lg:justify-start pt-[var(--nav-height)] pb-4 lg:pt-[6rem] lg:pb-0 px-4 text-center"
        >
          <div className="max-w-3xl lg:max-w-4xl w-full">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-100/80 px-4 py-1.5 text-[0.58rem] sm:text-[0.64rem] font-bold uppercase tracking-[0.22em] text-sky-950 shadow-sm backdrop-blur-md">
              <Sparkles className="size-3.5 text-sky-600" />
              <span>Curated Eyewear Atelier · 2026 Collection</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-3.5 sm:mt-4 font-sans text-[clamp(2.35rem,5.2vw,4.8rem)] font-extrabold tracking-[-0.035em] text-[#0b1320] leading-[1.02]">
              Framed for how
              <br />
              <span className="text-[#0f172a]">you see the world</span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-3.5 sm:mt-4 max-w-xl text-[0.90rem] leading-relaxed font-normal text-slate-600 sm:text-[1.05rem]">
              Ayn Care frames are shaped around real lives—lightweight acetate and
              hand-polished hinges for a fit you&apos;ll forget you&apos;re wearing.
            </p>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="#collection"
                className="btn-luxe-dark flex items-center gap-2.5 rounded-full px-6 sm:px-7 py-3 text-[0.68rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.15em]"
              >
                <span>Shop the edit</span>
                <ArrowRight className="size-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setAppointmentOpen(true)}
                className="btn-luxe-outline flex items-center gap-2.5 rounded-full px-6 sm:px-7 py-3 text-[0.68rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.15em] cursor-pointer"
              >
                <span>Find my fit</span>
                <Sparkles className="size-3.5 text-sky-600" />
              </button>
            </div>

            {/* Dedicated Hero Dock Slot for Persistent Sunglasses */}
            <div
              ref={heroDockRef}
              aria-hidden="true"
              className="mt-6 sm:mt-8 lg:mt-10 mx-auto w-[16rem] sm:w-[22rem] md:w-[28rem] lg:w-[32rem] aspect-[1044/363] pointer-events-none"
            />
          </div>
        </motion.div>

        {/* ===================================================================
            LAYER 2: ABOUT US EDITORIAL (Top-anchored on mobile to eliminate dead gap)
           =================================================================== */}
        <motion.div
          ref={aboutLayerRef}
          style={{
            opacity: aboutOpacity,
            y: aboutY,
            pointerEvents: aboutPointerEvents,
          }}
          className="absolute inset-0 z-20 flex items-start lg:items-center justify-center pt-[calc(var(--nav-height)+0.75rem)] sm:pt-[calc(var(--nav-height)+1.25rem)] lg:pt-0 px-4 sm:px-6 lg:px-12"
        >
          <div
            ref={aboutContentRef}
            className="container-luxe mx-auto grid items-center gap-6 lg:grid-cols-[1.14fr_0.75fr_0.9fr] lg:gap-8 xl:gap-12 w-full"
          >
            {/* COLUMN 1: THE BRAND STORY (Optics India 1996 + Ayn Care) */}
            <div className="flex flex-col text-left w-full">
              {/* Heritage Badge */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-sky-400/35 bg-white/90 px-3 sm:px-3.5 py-1 text-[0.50rem] sm:text-[0.55rem] font-bold uppercase tracking-[0.13em] sm:tracking-[0.2em] text-sky-950 shadow-xs backdrop-blur-md w-max max-w-full">
                <span className="size-1.5 sm:size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="truncate">Ayn Care · A Branch of Optics India</span>
                <span className="text-sky-600 font-semibold shrink-0">• Est. 1996</span>
              </div>

              {/* Main Headline */}
              <h2 className="mt-2 sm:mt-4 font-sans text-[clamp(1.68rem,4.4vw,3.9rem)] font-extrabold tracking-[-0.035em] text-[#0b1320] leading-[1.05]">
                Built for Clarity.
                <br />
                <span className="text-slate-800">Designed for You.</span>
              </h2>

              {/* Narrative Tabs */}
              <div className="mt-2.5 sm:mt-5 flex items-center gap-1.5 sm:gap-2 border-b border-slate-300/60 pb-2.5 sm:pb-3 overflow-x-auto no-scrollbar">
                {[
                  { id: "all", mobileLabel: "All", desktopLabel: "Complete Story" },
                  { id: "optics-india", mobileLabel: "Optics India", desktopLabel: "Optics India (1996)" },
                  { id: "ayn-care", mobileLabel: "AYN Care", desktopLabel: "AYN CARE Clinic" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveStoryTab(tab.id)}
                    className={cn(
                      "rounded-full border px-3 sm:px-3.5 py-1.5 text-[0.54rem] sm:text-[0.58rem] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition cursor-pointer shrink-0 whitespace-nowrap",
                      activeStoryTab === tab.id
                        ? "border-[#0d1522] bg-[#0d1522] text-white shadow-sm"
                        : "border-slate-300/60 bg-white/75 text-slate-700 hover:bg-white hover:text-slate-950",
                    )}
                  >
                    <span className="sm:hidden">{tab.mobileLabel}</span>
                    <span className="hidden sm:inline">{tab.desktopLabel}</span>
                  </button>
                ))}
              </div>

              {/* Story Narrative Box */}
              <div className="mt-2.5 sm:mt-4">
                {/* MOBILE VIEW (lg:hidden): Story Card on Left, Vertical Sunglasses Dock on Right */}
                <div className="flex lg:hidden flex-row items-center gap-2.5 w-full">
                  <div className="flex-1 min-w-0">
                    <div className="min-h-[144px] sm:min-h-[164px] flex flex-col justify-center rounded-2xl border border-white/85 bg-white/80 p-3 sm:p-4 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.08)] backdrop-blur-md text-[0.71rem] sm:text-[0.78rem] leading-[1.52] text-slate-700">
                      {activeStory.showFounder ? (
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="relative size-8 sm:size-9 rounded-full overflow-hidden border border-sky-400/60 shadow-xs shrink-0">
                            <Image
                              src="/assets/images/founder_anwar_basha.jpg"
                              alt="A.S. Anwar Basha — Founder"
                              fill
                              sizes="36px"
                              className="object-cover"
                              style={{ objectPosition: "center 38%" }}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-[0.50rem] sm:text-[0.56rem] font-bold uppercase tracking-wider text-sky-900">
                              <Clock className="size-2.5 sm:size-3 text-sky-600 shrink-0" />
                              <span className="truncate">{activeStory.eyebrow}</span>
                            </div>
                            <p className="text-[0.64rem] sm:text-[0.70rem] font-bold text-slate-900 truncate">
                              A.S. Anwar Basha, Founder
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-[0.54rem] sm:text-[0.58rem] font-bold uppercase tracking-wider text-emerald-900 mb-1.5">
                          <Eye className="size-3 text-emerald-600 shrink-0" />
                          <span className="truncate">{activeStory.eyebrow}</span>
                        </div>
                      )}
                      <p>{activeStory.mobileBody}</p>
                    </div>
                  </div>

                  {/* Right Side: Dedicated Vertical Slot for the 90deg Sunglasses */}
                  <div
                    ref={mobileDockRef}
                    aria-hidden="true"
                    className="w-[68px] sm:w-[82px] md:w-[92px] h-[144px] sm:h-[164px] md:h-[180px] shrink-0 pointer-events-none flex items-center justify-center"
                  />
                </div>

                {/* DESKTOP VIEW (hidden lg:block): Dual card editorial */}
                <div className="hidden lg:block space-y-3.5 text-[0.78rem] leading-relaxed text-slate-700 sm:text-[0.88rem]">
                  {activeStoryTab === "all" && (
                    <>
                      <div className="rounded-2xl border border-white/60 bg-white/55 p-4 sm:p-5 shadow-sm backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className="relative size-11 rounded-full overflow-hidden border-2 border-sky-400/60 shadow-sm shrink-0">
                            <Image
                              src="/assets/images/founder_anwar_basha.jpg"
                              alt="A.S. Anwar Basha — Founder"
                              fill
                              sizes="44px"
                              className="object-cover"
                              style={{ objectPosition: "center 38%" }}
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-[0.58rem] font-bold uppercase tracking-wider text-sky-900">
                              <Clock className="size-3 text-sky-600 shrink-0" />
                              <span>The Optics India Heritage — Since 1996</span>
                            </div>
                            <p className="text-[0.74rem] font-bold text-slate-900">
                              A.S. Anwar Basha, Founder
                            </p>
                          </div>
                        </div>
                        <p>
                          <strong>Optics India</strong> was founded in 1996 by <strong>A.S. Anwar Basha</strong>, who began with a heartfelt commitment to providing quality eyewear and reliable optical precision to the people of Tiruvannamalai.
                        </p>
                        <p className="mt-1.5 text-slate-600 text-[0.78rem] leading-5">
                          From precision lens crafting to a premier retail optical destination, we provide dedicated optometrist guidance, personalized frame fittings, and lifetime after-sales care.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/60 bg-white/55 p-4 sm:p-5 shadow-sm backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-wider text-emerald-900 mb-1.5">
                          <Eye className="size-3.5 text-emerald-600" />
                          <span>AYN CARE – Eye Clinic & Opticals</span>
                        </div>
                        <p>
                          At <strong>AYN CARE</strong>, we carry forward this esteemed heritage with modern clinical optometry, comprehensive 12-step corneal vision tests, and personalized optical styling.
                        </p>
                      </div>
                    </>
                  )}

                  {activeStoryTab === "optics-india" && (
                    <div className="rounded-2xl border border-white/60 bg-white/55 p-3.5 sm:p-5 shadow-sm backdrop-blur-sm">
                      <div className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-wider text-sky-900 mb-1.5">
                        <Clock className="size-3.5 text-sky-600" />
                        <span>The Optics India Heritage — Since 1996</span>
                      </div>
                      <p>
                        <strong>Optics India</strong> was founded in 1996 by <strong>A.S. Anwar Basha</strong>, who began with a heartfelt commitment to providing quality eyewear and reliable optical precision to the people of Tiruvannamalai.
                      </p>
                      <p className="mt-1.5 text-slate-600 text-[0.76rem] sm:text-[0.78rem] leading-5">
                        From precision lens crafting to a premier retail optical destination, we provide dedicated optometrist guidance, personalized frame fittings, and lifetime after-sales care.
                      </p>
                    </div>
                  )}

                  {activeStoryTab === "ayn-care" && (
                    <div className="rounded-2xl border border-white/60 bg-white/55 p-3.5 sm:p-5 shadow-sm backdrop-blur-sm">
                      <div className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-wider text-emerald-900 mb-1.5">
                        <Eye className="size-3.5 text-emerald-600" />
                        <span>AYN CARE – Eye Clinic & Opticals</span>
                      </div>
                      <p>
                        At <strong>AYN CARE</strong>, we carry forward this esteemed heritage with modern clinical optometry, comprehensive 12-step corneal vision tests, and personalized optical styling.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons (50/50 side-by-side on mobile) */}
              <div className="mt-3 sm:mt-5 flex flex-row items-center gap-2.5 sm:gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="btn-luxe-dark h-11 sm:h-12 flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-6 text-[0.58rem] sm:text-[0.64rem] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap cursor-pointer"
                >
                  <span className="whitespace-nowrap">Book an Exam</span>
                  <CalendarCheck className="size-3.5 shrink-0" />
                </button>

                <Link
                  href="#collection"
                  className="btn-luxe-outline h-11 sm:h-12 flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-6 text-[0.58rem] sm:text-[0.64rem] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap"
                >
                  <span className="whitespace-nowrap">Explore</span>
                  <ArrowRight className="size-3.5 shrink-0 text-slate-600" />
                </Link>
              </div>

              {/* MOBILE EDITORIAL PHOTO STRIP (Balances lower viewport & matches desktop story) */}
              <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:hidden w-full">
                {EDITORIAL_CARDS.map((card) => (
                  <EditorialPhotoCard key={card.title} card={card} compact />
                ))}
              </div>
            </div>

            {/* COLUMN 2: EMPTY ANCHOR DOCK (Desktop sunglasses destination) */}
            <div
              ref={desktopDockRef}
              aria-hidden="true"
              className="hidden lg:flex h-[520px] w-full items-center justify-center pointer-events-none"
            />

            {/* COLUMN 3: STACKED EDITORIAL PHOTOGRAPHY (Desktop) */}
            <div className="hidden lg:flex flex-col gap-4">
              {EDITORIAL_CARDS.map((card) => (
                <EditorialPhotoCard key={card.title} card={card} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            LAYER 3: THE PERSISTENT SPATIAL SUNGLASSES RIG
            Continuous 3D object that rotates 90deg and glides into About dock
           =================================================================== */}
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            rotate: smoothRotate,
            scale: smoothScale,
            rotateX: tiltX,
            rotateY: tiltY,
          }}
          className="absolute z-30 pointer-events-none flex items-center justify-center w-[16rem] sm:w-[22rem] md:w-[28rem] lg:w-[34rem] xl:w-[36rem] aspect-square"
        >
          <div className="relative w-full aspect-[1044/363]">
            <Image
              src="/assets/images/hero-sunglasses-clean.png"
              alt="Ayn Care Obsidian Polarized Sunglasses — Signature Edition"
              fill
              priority
              sizes="(max-width: 640px) 95vw, (max-width: 1024px) 80vw, 560px"
              className="object-contain drop-shadow-[0_24px_38px_rgba(15,23,42,0.28)]"
            />

            {/* Dynamic Horizontal Ground Contact Shadow (Hero state) */}
            <motion.div
              style={{ opacity: horizontalShadow }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[76%] h-7 rounded-full bg-slate-950/22 blur-md pointer-events-none"
            />

            {/* Dynamic Vertical Contact Shadow (About vertical 90deg state) */}
            <motion.div
              style={{ opacity: verticalShadow }}
              className="absolute top-1/2 -right-6 -translate-y-1/2 w-7 h-[72%] rounded-full bg-slate-950/25 blur-md pointer-events-none"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Export both named variants for maximum compatibility
export const HeroAboutExperience = HeroAboutSection;
