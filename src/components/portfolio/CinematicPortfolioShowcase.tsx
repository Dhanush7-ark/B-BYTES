"use client";

import { useEffect, useRef, useCallback, type JSX } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "@/hooks/useTheme";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────── PROJECT DATA (9 PROJECTS) ─────────────────────────── */

export interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  year: string;
  description: string;
  image: string;
  accentColor: string;
  ambientGlow: string;
  secondaryGlow?: string;
  aspect: "landscape" | "laptop" | "monitor" | "mobile";
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "digital-marketing",
    name: "DIGITAL MARKETING",
    category: "PERFORMANCE & GROWTH",
    year: "2025",
    description:
      "A bold digital agency website showcasing premium branding, striking typography, and conversion-focused services with a modern editorial aesthetic.",
    image: "/projects/digital-marketing.jpg",
    accentColor: "#F97316",
    ambientGlow: "rgba(249, 115, 22, 0.45)",
    secondaryGlow: "rgba(245, 158, 11, 0.22)",
    aspect: "laptop",
  },
  {
    id: "web-mobile-development",
    name: "WEB & MOBILE DEVELOPMENT",
    category: "CROSS-PLATFORM ECOSYSTEMS",
    year: "2025",
    description:
      "Next-generation responsive web and native iOS & Android applications built with React, Next.js, Flutter, and sub-millisecond edge APIs.",
    image: "/projects/web-mobile-development.jpg",
    accentColor: "#EF4444",
    ambientGlow: "rgba(239, 68, 68, 0.45)",
    secondaryGlow: "rgba(249, 115, 22, 0.25)",
    aspect: "laptop",
  },
  {
    id: "ai-ml-services",
    name: "AI / ML SERVICES",
    category: "NEURAL ARCHITECTURE",
    year: "2025",
    description:
      "Custom foundation model fine-tuning, computer vision pipelines, predictive intelligence, and ultra-fast hardware-accelerated inference.",
    image: "/projects/ai-ml-services.jpg",
    accentColor: "#A78BFA",
    ambientGlow: "rgba(124, 58, 237, 0.45)",
    secondaryGlow: "rgba(249, 115, 22, 0.28)",
    aspect: "monitor",
  },
  {
    id: "desktop-development",
    name: "DESKTOP DEVELOPMENT",
    category: "HIGH-PERFORMANCE CLIENTS",
    year: "2025",
    description:
      "Ultra-low latency desktop applications for macOS, Windows, and Linux engineered with Rust, C++, and GPU-rendered canvas pipelines.",
    image: "/projects/desktop-development.jpg",
    accentColor: "#06B6D4",
    ambientGlow: "rgba(6, 182, 212, 0.45)",
    secondaryGlow: "rgba(14, 165, 233, 0.25)",
    aspect: "monitor",
  },
  {
    id: "graphic-designing",
    name: "GRAPHIC DESIGNING",
    category: "EDITORIAL BRAND ATELIER",
    year: "2025",
    description:
      "Visionary brand identities, 3D visual assets, bespoke editorial typography, motion systems, and award-winning digital aesthetic design.",
    image: "/projects/graphic-designing.jpg",
    accentColor: "#38BDF8",
    ambientGlow: "rgba(56, 189, 248, 0.45)",
    secondaryGlow: "rgba(147, 51, 234, 0.25)",
    aspect: "laptop",
  },
  {
    id: "ai-agent-deployment",
    name: "AI AGENT DEPLOYMENT",
    category: "AUTONOMOUS AGENT SWARMS",
    year: "2025",
    description:
      "Autonomous multi-agent swarms with tool-calling reasoning frameworks, self-healing workflow automation, and enterprise orchestration.",
    image: "/projects/ai-agent-deployment.jpg",
    accentColor: "#a4c330",
    ambientGlow: "rgba(164, 195, 48, 0.48)",
    secondaryGlow: "rgba(34, 197, 94, 0.25)",
    aspect: "laptop",
  },
  {
    id: "cyber-security",
    name: "CYBER SECURITY",
    category: "ZERO-TRUST DEFENSE",
    year: "2025",
    description:
      "Hardened zero-trust defense perimeters, automated threat hunting, military-grade end-to-end encryption, and continuous security auditing.",
    image: "/projects/cyber-security.jpg",
    accentColor: "#C084FC",
    ambientGlow: "rgba(168, 85, 247, 0.45)",
    secondaryGlow: "rgba(147, 51, 234, 0.25)",
    aspect: "laptop",
  },
  {
    id: "it-infrastructure",
    name: "IT INFRASTRUCTURE",
    category: "MISSION-CRITICAL SYSTEMS",
    year: "2025",
    description:
      "Enterprise Kubernetes cluster orchestration, multi-region failover architecture, automated CI/CD pipelines, and 99.999% uptime reliability.",
    image: "/projects/it-infrastructure.jpg",
    accentColor: "#00F0FF",
    ambientGlow: "rgba(0, 240, 255, 0.45)",
    secondaryGlow: "rgba(14, 165, 233, 0.25)",
    aspect: "monitor",
  },
  {
    id: "cloud-applications",
    name: "CLOUD APPLICATIONS",
    category: "SERVERLESS & DISTRIBUTED EDGE",
    year: "2025",
    description:
      "Resilient cloud-native microservices, serverless event-driven backends, globally distributed edge data meshes, and elastic auto-scaling.",
    image: "/projects/cloud-applications.jpg",
    accentColor: "#EAB308",
    ambientGlow: "rgba(234, 179, 8, 0.45)",
    secondaryGlow: "rgba(249, 115, 22, 0.22)",
    aspect: "laptop",
  },
];

/* ─────────────────────────── COMPONENT ─────────────────────────── */

export function CinematicPortfolioShowcase(): JSX.Element {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const containerRef = useRef<HTMLDivElement>(null);
  const pinnedStageRef = useRef<HTMLDivElement>(null);
  
  // Track active project index via ref to avoid React re-renders during high-frequency scrolling
  const activeProjectIndexRef = useRef(0);

  // High-performance direct DOM ref for mouse tilt parallax (zero React re-renders while scrolling)
  const bgWrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!bgWrapperRef.current) return;
    const { innerWidth, innerHeight } = window;
    const x = ((e.clientX / innerWidth - 0.5) * -14).toFixed(1);
    const y = ((e.clientY / innerHeight - 0.5) * -14).toFixed(1);
    bgWrapperRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  // Programmatic smooth scroll to any project
  const snapPoints = [
    0,
    1 / 9,
    2 / 9,
    3 / 9,
    4 / 9,
    5 / 9,
    6 / 9,
    7 / 9,
    8 / 9,
    1.0,
  ];

  const scrollToProject = (index: number) => {
    if (!containerRef.current) return;
    const totalScroll = containerRef.current.offsetHeight - window.innerHeight;
    const scrollFraction = snapPoints[Math.min(snapPoints.length - 1, Math.max(0, index))];
    const targetY = containerRef.current.offsetTop + totalScroll * scrollFraction;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const container = containerRef.current;
    const stage = pinnedStageRef.current;
    if (!container || !stage) return;

    const ctx = gsap.context(() => {
      // MASTER SCROLL TIMELINE: Contiguous, collision-free timeline for all 9 cards
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: stage,
          pinSpacing: true,
          refreshPriority: 2,
          anticipatePin: 1, // Pre-calculates pinning to eliminate lag when scrolling into section
          scrub: 0.6, // Smooth responsive 1-scroll-per-card scrubbing without scroll-fighting
          fastScrollEnd: true,
          onUpdate: (self) => {
            const p = self.progress;
            const totalProjects = SHOWCASE_PROJECTS.length; // 9
            const idx = Math.min(totalProjects - 1, Math.max(0, Math.round(p * 9)));
            activeProjectIndexRef.current = idx;
          },
        },
      });

      // Targets
      const fg = SHOWCASE_PROJECTS.map((_, i) => stage.querySelector(`.project-fg-${i}`));
      const bg = SHOWCASE_PROJECTS.map((_, i) => stage.querySelector(`.project-bg-${i}`));
      const amb = SHOWCASE_PROJECTS.map((_, i) => stage.querySelector(`.project-amb-${i}`));
      const titleWrap = SHOWCASE_PROJECTS.map((_, i) => stage.querySelector(`.project-title-${i}`));
      const titleLines = SHOWCASE_PROJECTS.map((_, i) => stage.querySelectorAll(`.project-title-${i} .reveal-line`));
      const descWrap = SHOWCASE_PROJECTS.map((_, i) => stage.querySelector(`.project-desc-${i}`));
      const descLines = SHOWCASE_PROJECTS.map((_, i) => stage.querySelectorAll(`.project-desc-${i} .reveal-line`));

      const orangeBeam = stage.querySelector(".amron-orange-beam");
      const statementSection = stage.querySelector(".final-statement-wrap");
      const statementWords = stage.querySelectorAll(".statement-word");

      const easeInOut = "power2.inOut";
      const easeRevealOut = "power3.out";

      const numCards = SHOWCASE_PROJECTS.length; // 9

      // ─── INITIAL POSITIONS AT t = 0 ───
      // Project 0 is at center stage (Active)
      gsap.set(fg[0], { y: "0vh", scale: 1.0, opacity: 1, zIndex: 25 });
      gsap.set(bg[0], { autoAlpha: 0.82, scale: 1.25 });
      gsap.set(amb[0], { autoAlpha: 1 });
      gsap.set(titleWrap[0], { autoAlpha: 1 });
      gsap.set(descWrap[0], { autoAlpha: 1 });
      gsap.set(titleLines[0], { y: "0%", opacity: 1 });
      gsap.set(descLines[0], { y: "0%", opacity: 1 });

      // Project 1 is queued at bottom preview (y: 35vh)
      gsap.set(fg[1], { y: "35vh", scale: 0.28, opacity: 0.85, zIndex: 10 });
      gsap.set(bg[1], { autoAlpha: 0, scale: 1.15 });
      gsap.set(amb[1], { autoAlpha: 0 });
      gsap.set(titleWrap[1], { autoAlpha: 0 });
      gsap.set(descWrap[1], { autoAlpha: 0 });
      gsap.set(titleLines[1], { y: "125%", opacity: 0 });
      gsap.set(descLines[1], { y: "125%", opacity: 0 });

      // Projects 2..8 are strictly offscreen bottom
      for (let i = 2; i < numCards; i++) {
        gsap.set(fg[i], { y: "85vh", scale: 0.22, opacity: 0, zIndex: 1 });
        gsap.set(bg[i], { autoAlpha: 0, scale: 1.15 });
        gsap.set(amb[i], { autoAlpha: 0 });
        gsap.set(titleWrap[i], { autoAlpha: 0 });
        gsap.set(descWrap[i], { autoAlpha: 0 });
        gsap.set(titleLines[i], { y: "125%", opacity: 0 });
        gsap.set(descLines[i], { y: "125%", opacity: 0 });
      }

      /* ─────────────────────────────────────────────────────────────
         NON-OVERLAPPING CONTIGUOUS CARD CAROUSEL FOR ALL 9 CARDS
         Each card index k features:
           1. Generous stationary DWELL zone at center (0vh) with
              title on left & description/badge on right fully visible.
           2. Fluid TRANSITION to the next card with masked typography rolls.
         ───────────────────────────────────────────────────────────── */
      const T_step = 2.0; // 2.0s total per card step
      const dwell = 0.8;  // 0.8s stationary hold at center stage
      const trans = 1.2;  // 1.2s travel time to next position

      for (let i = 0; i < numCards - 1; i++) {
        const t_start = i * T_step;
        const t_trans = t_start + dwell; // Transition starts after dwell period
        const t_end = (i + 1) * T_step;

        // 1. Previous card i - 1 exits offscreen UP
        if (i > 0) {
          masterTl.set(fg[i - 1], { zIndex: 5 }, t_trans);
          masterTl.to(fg[i - 1], {
            y: "-85vh",
            scale: 0.22,
            opacity: 0,
            duration: trans * 0.75,
            ease: easeInOut,
          }, t_trans);
          masterTl.set(fg[i - 1], { y: "-100vh", opacity: 0, zIndex: 1 }, t_end);
        }

        // 2. Current active card i stays centered during dwell, then moves from Center to Top Preview slot (-35vh)
        masterTl.set(fg[i], { zIndex: 15 }, t_trans);
        masterTl.to(fg[i], {
          y: "-35vh",
          scale: 0.28,
          opacity: 0.85,
          duration: trans,
          ease: easeInOut,
        }, t_trans);
        masterTl.set(fg[i], { zIndex: 10 }, t_end);

        masterTl.to(bg[i], {
          autoAlpha: 0,
          scale: 1.35,
          duration: trans * 0.75,
          ease: easeInOut,
        }, t_trans);
        masterTl.to(amb[i], {
          autoAlpha: 0,
          duration: trans * 0.75,
          ease: easeInOut,
        }, t_trans);

        // Text i rolls UP & OUT through mask only when transition begins
        masterTl.to(titleLines[i], {
          y: "-100%",
          opacity: 0,
          stagger: 0.03,
          duration: 0.45,
          ease: "power2.in",
        }, t_trans);
        masterTl.to(descLines[i], {
          y: "-100%",
          opacity: 0,
          stagger: 0.03,
          duration: 0.45,
          ease: "power2.in",
        }, t_trans);
        masterTl.set([titleWrap[i], descWrap[i]], { autoAlpha: 0 }, t_trans + 0.48);

        // 3. Card i + 1 moves from Bottom Preview (35vh) into Center Stage (0vh)
        masterTl.set(fg[i + 1], { zIndex: 25 }, t_trans);
        masterTl.to(fg[i + 1], {
          y: "0vh",
          scale: 1.0,
          opacity: 1,
          duration: trans,
          ease: easeInOut,
        }, t_trans);

        masterTl.fromTo(bg[i + 1],
          { scale: 1.15, autoAlpha: 0 },
          { scale: 1.25, autoAlpha: 0.82, duration: trans, ease: easeInOut },
          t_trans
        );
        masterTl.fromTo(amb[i + 1],
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: trans, ease: easeInOut },
          t_trans
        );

        // Special accent light beam for Amron / Desktop Dev
        if (i === 0 && orangeBeam) {
          masterTl.fromTo(orangeBeam,
            { opacity: 0, scaleY: 0.5 },
            { opacity: 0.85, scaleY: 1, duration: 1.0, ease: easeInOut },
            t_trans + 0.2
          );
        } else if (i === 1 && orangeBeam) {
          masterTl.to(orangeBeam, { opacity: 0, duration: 0.8, ease: easeInOut }, t_trans);
        }

        // Text i + 1 rolls IN from DOWN to UP (arriving at center stage and settling before t_end)
        masterTl.set([titleWrap[i + 1], descWrap[i + 1]], { autoAlpha: 1 }, t_trans + 0.3);
        masterTl.fromTo(titleLines[i + 1],
          { y: "100%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.04, duration: 0.65, ease: easeRevealOut },
          t_trans + 0.38
        );
        masterTl.fromTo(descLines[i + 1],
          { y: "100%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.04, duration: 0.65, ease: easeRevealOut },
          t_trans + 0.42
        );

        // 4. Card i + 2 enters from bottom offscreen into Bottom Preview slot (35vh)
        if (i + 2 < numCards) {
          masterTl.set(fg[i + 2], { zIndex: 10 }, t_trans + 0.15);
          masterTl.fromTo(fg[i + 2],
            { y: "85vh", scale: 0.22, opacity: 0 },
            { y: "35vh", scale: 0.28, opacity: 0.85, duration: trans * 0.75, ease: "power2.out" },
            t_trans + 0.15
          );
        }
      }

      /* ─────────────────────────────────────────────────────────────
         PHASE 10: FINAL STATEMENT (16.0s -> 18.0s)
         ───────────────────────────────────────────────────────────── */
      const lastIndex = numCards - 1; // 8
      const finalStart = lastIndex * T_step; // 16.0s
      const finalTrans = finalStart + dwell; // 16.8s
      const finalEnd = (lastIndex + 1) * T_step; // 18.0s

      // Card 7 exits out top
      masterTl.set(fg[lastIndex - 1], { zIndex: 5 }, finalTrans);
      masterTl.to(fg[lastIndex - 1], {
        y: "-85vh",
        scale: 0.22,
        opacity: 0,
        duration: 0.9,
        ease: easeInOut,
      }, finalTrans);
      masterTl.set(fg[lastIndex - 1], { opacity: 0, y: "-100vh", zIndex: 1 }, finalEnd);

      // Card 8 slides up to upper-middle; background aura dims
      masterTl.to(fg[lastIndex], {
        y: "-18vh",
        scale: 0.65,
        opacity: 0.55,
        duration: 1.0,
        ease: easeInOut,
      }, finalTrans);
      masterTl.to(bg[lastIndex], {
        opacity: 0.08,
        filter: "blur(55px)",
        duration: 1.0,
        ease: easeInOut,
      }, finalTrans);
      masterTl.to(amb[lastIndex], {
        opacity: 0.12,
        duration: 1.0,
        ease: easeInOut,
      }, finalTrans);

      // Text 8 rolls out
      masterTl.to(titleLines[lastIndex], {
        y: "-100%",
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      }, finalTrans);
      masterTl.to(descLines[lastIndex], {
        y: "-100%",
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      }, finalTrans);
      masterTl.set([titleWrap[lastIndex], descWrap[lastIndex]], { autoAlpha: 0 }, finalTrans + 0.55);

      // Final Statement reveals in Bodoni Red
      if (statementSection && statementWords.length > 0) {
        masterTl.fromTo(statementSection,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          finalTrans + 0.3
        );
        masterTl.fromTo(
          statementWords,
          { opacity: 0, y: 24, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.035, duration: 0.8, ease: easeInOut },
          finalTrans + 0.38
        );
      }
    }, container);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#050505] text-white selection:bg-[#FF1A00] selection:text-black"
      style={{
        // Responsive 520vh scroll track: exactly 1 scroll gesture per card
        height: "520vh",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* ─── PINNED FULL-SCREEN STAGE ─── */}
      <div
        ref={pinnedStageRef}
        className={`relative h-[100dvh] w-full overflow-hidden select-none ${
          isLight ? "bg-[#f6f9ee]" : "bg-[#050505]"
        }`}
      >
        {/* ─── LIGHT THEME: MISTY WHITE & GREEN MOUNTAIN BACKDROP ─── */}
        {isLight && (
          <>
            <img
              src="/images/portfolio-mountains-light.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center select-none"
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#f6f9ee] via-[#f6f9ee]/75 to-transparent z-[5]" />
          </>
        )}

        {/* ─── DARK THEME: BACKGROUND AMBIENT GLOW SYSTEM ─── */}
        {!isLight && SHOWCASE_PROJECTS.map((proj, idx) => (
          <div
            key={`amb-${proj.id}`}
            className={`project-amb-${idx} pointer-events-none absolute inset-0 transition-opacity duration-700`}
            style={{
              opacity: idx === 0 ? 1 : 0,
              background: `radial-gradient(ellipse 75% 65% at 50% 45%, ${proj.ambientGlow}, transparent 70%), radial-gradient(circle at 75% 30%, ${proj.secondaryGlow || "transparent"}, transparent 50%)`,
            }}
          />
        ))}

        {/* ─── PHASE 03 VERTICAL ORANGE LIGHT BEAM (Dark Theme only) ─── */}
        <div
          className={`amron-orange-beam pointer-events-none absolute left-4 sm:left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#F97316] to-transparent opacity-0 shadow-[0_0_15px_#F97316] ${
            isLight ? "hidden" : ""
          }`}
        />

        {/* ─── DARK THEME: ENLARGED BLURRED BACKGROUND IMAGES (Atmospheric Aura Layer) ─── */}
        {!isLight && (
          <>
            <div
              ref={bgWrapperRef}
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
            >
              {SHOWCASE_PROJECTS.map((proj, idx) => (
                <div
                  key={`bg-${proj.id}`}
                  className={`project-bg-${idx} absolute inset-0 flex items-center justify-center will-change-transform`}
                  style={{
                    opacity: idx === 0 ? 0.82 : 0,
                    visibility: idx === 0 ? "visible" : "hidden",
                  }}
                >
                  <img
                    src={proj.image}
                    alt=""
                    className="h-[120%] w-[120%] max-w-none object-cover pointer-events-none select-none"
                    style={{
                      filter: "blur(24px)",
                      transform: "scale(1.08) translateZ(0)",
                    }}
                    loading={idx <= 1 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>

            {/* ─── SUBTLE AMBIENT TINT & SOFT PERIMETER VIGNETTE ─── */}
            <div className="pointer-events-none absolute inset-0 bg-black/35" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,5,5,0.7)_100%)]" />
          </>
        )}

        {/* ─── FOREGROUND PRESENTATION IMAGES (3-Card Carousel: Top, Center, Bottom) ─── */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4 sm:px-8">
          {SHOWCASE_PROJECTS.map((proj, idx) => {
            const maxWidthStyle =
              proj.aspect === "mobile"
                ? "max-w-[calc(100vw-2rem)] sm:max-w-[440px] lg:max-w-[380px] xl:max-w-[440px] 2xl:max-w-[520px]"
                : "max-w-[calc(100vw-2rem)] sm:max-w-[520px] lg:max-w-[400px] xl:max-w-[460px] 2xl:max-w-[540px]";

            return (
              <div
                key={`fg-${proj.id}`}
                className={`project-fg-${idx} absolute w-full ${maxWidthStyle} flex items-center justify-center will-change-transform`}
                style={{
                  transformOrigin: "center center",
                  opacity: idx === 0 ? 1 : idx === 1 ? 0.85 : 0,
                  transform:
                    idx === 0
                      ? "translate3d(0, 0vh, 0) scale(1)"
                      : idx === 1
                      ? "translate3d(0, 35vh, 0) scale(0.28)"
                      : "translate3d(0, 85vh, 0) scale(0.22)",
                  zIndex: idx === 0 ? 20 : idx === 1 ? 10 : 1,
                }}
              >
                <div
                  onClick={() => {
                    if (activeProjectIndexRef.current !== idx) {
                      scrollToProject(idx);
                    }
                  }}
                  className={`relative w-fit max-w-full rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer pointer-events-auto transition-transform hover:scale-[1.01] flex items-center justify-center ${
                    isLight
                      ? "border border-[#84cc16]/45 shadow-[0_24px_60px_rgba(22,34,8,0.14),0_0_45px_rgba(120,185,35,0.22)]"
                      : "shadow-[0_25px_65px_rgba(0,0,0,0.85),0_10px_25px_rgba(0,0,0,0.6)]"
                  }`}
                >
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-auto max-w-full max-h-[28vh] sm:max-h-[31vh] lg:max-h-[42vh] h-auto object-contain block select-none pointer-events-auto"
                    draggable={false}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── TOP-LEFT CORNER: CYBER-GOTHIC SPARK EMBLEM (Cleared below fixed Navbar) ─── */}
        <div className="absolute top-14 left-4 sm:top-20 sm:left-10 lg:left-12 z-40 select-none pointer-events-none">
          <svg
            className={`w-7 h-7 sm:w-10 sm:h-10 lg:w-12 lg:h-12 ${
              isLight
                ? "text-[#162208]"
                : "text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]"
            }`}
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Symmetrical Cyber-Gothic Spiked Wings matching Image 1 */}
            <path d="M 50 15 C 46 28 38 35 22 38 C 32 44 36 52 32 68 C 38 58 45 62 48 78 C 50 82 50 82 50 82" />
            <path d="M 50 15 C 54 28 62 35 78 38 C 68 44 64 52 68 68 C 62 58 55 62 52 78 C 50 82 50 82 50 82" />
            <path d="M 32 38 C 22 28 14 32 10 42 C 18 45 25 44 30 48" />
            <path d="M 68 38 C 78 28 86 32 90 42 C 82 45 75 44 70 48" />
            <path d="M 28 54 C 18 56 12 65 14 74 C 20 68 26 66 32 64" />
            <path d="M 72 54 C 82 56 88 65 86 74 C 80 68 74 66 68 64" />
            <line x1="50" y1="10" x2="50" y2="90" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="3" fill="currentColor" />
          </svg>
        </div>

        {/* ─── LEFT/TOP: PROJECT NAME (Stacked above card on Mobile & Tablet <1024px, Left column on Desktop >=1024px) ─── */}
        <div className="absolute left-4 right-4 top-[19.5%] sm:top-[19.5%] lg:right-auto lg:left-6 xl:left-10 2xl:left-16 lg:top-1/2 lg:-translate-y-1/2 z-40 lg:w-[275px] xl:w-[345px] 2xl:w-[420px] h-14 sm:h-16 lg:h-[200px] pointer-events-none flex flex-col justify-center">
          {SHOWCASE_PROJECTS.map((proj, idx) => {
            const parts = proj.name.split(" ");
            const firstWord = parts[0];
            const restWords = parts.slice(1).join(" ");
            return (
              <div
                key={`title-${proj.id}`}
                className={`project-title-${idx} absolute inset-0 flex flex-col justify-center items-center lg:items-start text-center lg:text-left will-change-transform`}
                style={{ opacity: idx === 0 ? 1 : 0, visibility: idx === 0 ? "visible" : "hidden" }}
              >
                <div className="overflow-y-clip overflow-x-visible py-0.5 sm:py-1 w-full">
                  <h2
                    className={`reveal-line font-syne text-[clamp(1rem,4.3vw,1.3rem)] sm:text-2xl lg:text-[21px] xl:text-[26px] 2xl:text-[32px] font-bold tracking-tight uppercase leading-[1.12] will-change-transform ${
                      isLight
                        ? "text-[#162208]"
                        : "text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
                    }`}
                  >
                    {isLight && restWords ? (
                      <>
                        <span className="text-[#65a30d]">{firstWord}</span>{" "}
                        <span className="text-[#162208]">{restWords}</span>
                      </>
                    ) : (
                      proj.name
                    )}
                  </h2>
                  {isLight && (
                    <div className="reveal-line mx-auto lg:mx-0 mt-2 sm:mt-2.5 w-14 h-px bg-[#65a30d]/45" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── RIGHT/BOTTOM: EDITORIAL DESCRIPTION & CIRCULAR ORBIT BADGE ─── */}
        <div className="absolute left-4 right-4 top-[66%] sm:top-[68%] lg:left-auto lg:right-6 xl:right-10 2xl:right-16 lg:top-1/2 lg:-translate-y-1/2 z-40 lg:w-[230px] xl:w-[260px] 2xl:w-[310px] h-24 sm:h-28 lg:h-[240px] pointer-events-none">
          {SHOWCASE_PROJECTS.map((proj, idx) => (
            <div
              key={`desc-${proj.id}`}
              className={`project-desc-${idx} absolute inset-0 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left will-change-transform`}
              style={{ opacity: idx === 0 ? 1 : 0, visibility: idx === 0 ? "visible" : "hidden" }}
            >
              {/* Description Paragraph */}
              <div className="overflow-y-clip overflow-x-visible py-0.5 lg:py-1 max-w-lg lg:max-w-none">
                <p
                  className={`reveal-line text-[11px] sm:text-xs xl:text-[13px] font-normal leading-[1.55] lg:leading-[1.7] will-change-transform line-clamp-2 lg:line-clamp-none ${
                    isLight
                      ? "text-[#263512]"
                      : "text-white/90 drop-shadow-[0_2px_15px_rgba(0,0,0,0.95)]"
                  }`}
                >
                  {proj.description}
                </p>
              </div>

              {/* Circular Orbit Number Badge */}
              <div className="overflow-hidden py-0.5 lg:py-1 mt-2 sm:mt-2.5 lg:mt-6">
                <div className="reveal-line flex items-center justify-center lg:justify-start will-change-transform">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 lg:w-12 lg:h-12 rounded-full border flex items-center justify-center ${
                      isLight
                        ? "border-[#65a30d]/55 bg-white/75 shadow-[0_4px_16px_rgba(22,34,8,0.08)]"
                        : "border-white/45 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                    }`}
                  >
                    <span
                      className={`text-sm sm:text-base lg:text-xl font-light italic tracking-wider select-none pl-0.5 ${
                        isLight ? "text-[#162208]" : "text-white"
                      }`}
                      style={{ fontFamily: "var(--font-bodoni-72), 'Bodoni MT', 'Didot', Georgia, serif" }}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  {isLight && (
                    <div className="w-14 sm:w-20 h-[1.5px] bg-gradient-to-r from-[#65a30d] to-transparent ml-3" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ─── PHASE 10: FINAL ENDING SECTION (White Statement Bottom-Center) ─── */}
        <div
          className="final-statement-wrap pointer-events-none absolute bottom-14 sm:bottom-24 left-0 right-0 z-40 px-4 sm:px-12 flex flex-col items-center justify-center text-center opacity-0"
        >
          <div className="max-w-4xl mx-auto">
            <h1
              className={`text-[clamp(1.25rem,5.4vw,2.1rem)] sm:text-3xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.25] ${
                isLight ? "text-[#162208]" : "text-white"
              }`}
              style={{
                fontFamily: "var(--font-bodoni-72), 'Bodoni MT', 'Didot', Georgia, serif",
                textShadow: isLight
                  ? "none"
                  : "0 0 35px rgba(255,255,255,0.45), 0 0 70px rgba(255,255,255,0.2)",
              }}
            >
              {[
                "From", "the", "First", "Idea", "to", "the", "Final", "Frame,", "Every", "Step", "is", "Crafted", "to", "Create", "an", "Unforgettable", "Experience."
              ].map((word, wIdx) => (
                <span
                  key={`word-${wIdx}`}
                  className="statement-word inline-block mr-[0.28em] will-change-transform"
                >
                  {word}
                </span>
              ))}
            </h1>
            <div className="mt-3 sm:mt-4 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-neutral-300 opacity-80">
              DIGITAL ATELIER // BOUNTY BYTES AI STUDIOS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const CinematicShowcase = CinematicPortfolioShowcase;
export default CinematicPortfolioShowcase;

