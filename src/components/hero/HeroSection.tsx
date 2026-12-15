"use client";

import { useMemo, type JSX } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

interface HeroSectionProps {
  onWatchBuild?: () => void;
  onStartFree?: () => void;
}

/* ─────────────────────────────────────────────────────────────
   FLOATING LOGO-GREEN (#B2D234) EMBER PARTICLES
   ───────────────────────────────────────────────────────────── */
function FloatingEmbers() {
  const embers = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: `${15 + (i * 3.7) % 80}%`,
      bottom: `${(i * 4) % 65}%`,
      size: `${2 + (i % 3) * 1.5}px`,
      duration: `${4 + (i % 5) * 1.5}s`,
      delay: `${(i * 0.4) % 5}s`,
      drift: `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 10)}px`,
      opacity: 0.35 + (i % 4) * 0.18,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {embers.map((e) => (
        <motion.div
          key={`ember-${e.id}`}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{
            y: [-10, -180],
            x: [0, parseFloat(e.drift)],
            opacity: [0, e.opacity, 0],
          }}
          transition={{
            duration: parseFloat(e.duration),
            repeat: Infinity,
            delay: parseFloat(e.delay),
            ease: "easeOut",
          }}
          style={{
            position: "absolute",
            left: e.left,
            bottom: e.bottom,
            width: e.size,
            height: e.size,
            borderRadius: "50%",
            backgroundColor: "#B2D234",
            boxShadow: "0 0 8px #B2D234, 0 0 16px rgba(178, 210, 52, 0.8)",
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   HERO SECTION COMPONENT (CLEAN MINIMALIST VERSION)
   ───────────────────────────────────────────────────────────── */
export function HeroSection({ onWatchBuild, onStartFree }: HeroSectionProps): JSX.Element {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      className={`relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-start gap-4 sm:gap-6 lg:gap-0 lg:justify-center pt-14 sm:pt-16 lg:pt-32 pb-10 sm:pb-14 lg:pb-16 px-4 sm:px-10 lg:px-16 selection:bg-[#B2D234] selection:text-black ${isLight ? "bg-[#f6f9ee] text-[#162208]" : "bg-[#030704] text-white"
        }`}
    >

      {/* ─── 1. CINEMATIC PHOENIX & MOUNTAIN BACKGROUND (FULL-BLEED MOBILE/TABLET FRAMING + DESKTOP) ─── */}
      <div className="relative -mx-4 sm:-mx-10 lg:mx-0 w-[calc(100%+2rem)] sm:w-[calc(100%+5rem)] lg:w-full h-[40vh] min-h-[210px] max-h-[360px] sm:h-[44vh] sm:max-h-[440px] lg:max-h-none lg:h-full lg:absolute lg:inset-0 pointer-events-none select-none overflow-hidden">
        {/* The Clean Color-Graded Wallpaper in #B2D234 Logo Green */}
        <img
          src={isLight ? "/images/hero-phoenix-light.jpg" : "/images/phoenix-hero-lime.jpg"}
          alt="Emerald Phoenix atop Mountain in Project Colors"
          className={`w-full h-full object-cover ${isLight
            ? "object-[60%_center] lg:object-center"
            : "object-[62%_25%] sm:object-[60%_30%] lg:object-[62%_center] xl:object-center filter brightness-[1.02] contrast-[1.05]"
            }`}
        />

        {/* Dark Mode only: vignettes, ambient glows, orbit ring & bottom fade */}
        {!isLight && (
          <>
            <div className="hidden lg:block absolute inset-0 lg:w-[60%] pointer-events-none bg-gradient-to-r from-[#030704]/85 via-[#030704]/45 to-transparent" />
            <div className="lg:hidden absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,7,4,0.8)_100%)]" />
            <div className="lg:hidden absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-[#030704]/80 to-transparent pointer-events-none" />
            <div className="lg:hidden absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#030704] via-[#030704]/70 to-transparent pointer-events-none" />
            <div className="absolute top-1/4 right-1/4 w-[65vw] max-w-[600px] h-[65vw] max-h-[600px] bg-[radial-gradient(circle,rgba(178,210,52,0.18),transparent_65%)] blur-[70px] lg:blur-[90px]" />
            <div className="hidden sm:block absolute top-1/3 left-10 w-[45vw] max-w-[500px] h-[45vw] max-h-[500px] bg-[radial-gradient(circle,rgba(178,210,52,0.08),transparent_70%)] blur-[100px]" />
            <div
              className="absolute right-[10%] sm:right-[14%] top-[8%] sm:top-[12%] w-[190px] sm:w-[320px] md:w-[400px] lg:w-[680px] h-[190px] sm:h-[320px] md:h-[400px] lg:h-[680px] rounded-full border border-[#B2D234]/25 pointer-events-none"
              style={{
                boxShadow: "0 0 25px rgba(178, 210, 52, 0.15)",
              }}
            />
            <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#000000] via-[#000000]/60 to-transparent pointer-events-none" />
          </>
        )}

        {/* Light Mode only: soft bottom black fade so mountains merge seamlessly into the dark flames below */}
        {isLight && (
          <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 lg:h-28 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent pointer-events-none" />
        )}
      </div>

      {/* ─── 2. FLOATING LOGO-GREEN EMBERS / SPARKS (Dark Mode only) ─── */}
      {!isLight && <FloatingEmbers />}

      {/* ─── 3. MAIN HERO CONTENT AREA (LEFT COLUMN ON DESKTOP, BOTTOM ON MOBILE) ─── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col justify-center items-start pt-4 sm:pt-6 lg:pt-0">
        <div className="w-full max-w-2xl">

          {/* ─── HERO HEADLINE WITH EXACT MATCH LENS FLARE EFFECT ─── */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-syne text-[clamp(1.38rem,6.8vw,2.65rem)] sm:text-5xl md:text-[52px] lg:text-6xl xl:text-[76px] 2xl:text-[84px] font-bold tracking-tight leading-[1.06] mb-5 sm:mb-8 select-none"
          >
            {/* Line 1: Pure Crisp White (Dark) / Deep Forest (Light) */}
            <span
              className={`block ${isLight
                ? "text-[#162208]"
                : "text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
                }`}
            >
              Ignite Your
            </span>

            {/* Line 2: Infinite Potential with Gradient, Glow & Integrated Baseline Lens Flare */}
            <span className="relative inline-block mt-1 max-w-full">
              {/* Luminous Tinted Green Text */}
              <span
                className={`bg-gradient-to-b bg-clip-text text-transparent font-extrabold whitespace-nowrap sm:whitespace-normal ${isLight
                  ? "from-[#1a3306] via-[#3f6212] to-[#65a30d]"
                  : "from-[#F2FFE0] via-[#D5F565] to-[#B2D234]"
                  }`}
                style={{
                  filter: isLight
                    ? "drop-shadow(0 2px 10px rgba(63, 98, 18, 0.16))"
                    : "drop-shadow(0 0 25px rgba(178, 210, 52, 0.45))",
                }}
              >
                Infinite Potential
              </span>

              {/* ─── EXACT BASELINE LENS FLARE EFFECT ─── */}
              {/* 1. Main Horizontal Anamorphic Laser Beam directly across the baseline */}
              <span
                className="absolute -bottom-1 -left-2 sm:-left-12 -right-2 sm:-right-36 h-[2px] pointer-events-none block"
                style={{
                  background: "linear-gradient(90deg, transparent 0%, rgba(178, 210, 52, 0.3) 12%, rgba(178, 210, 52, 0.95) 35%, #FFFFFF 60%, rgba(178, 210, 52, 0.95) 80%, rgba(178, 210, 52, 0.3) 92%, transparent 100%)",
                  boxShadow: "0 0 10px #B2D234, 0 0 24px #B2D234, 0 0 50px rgba(178, 210, 52, 0.7)",
                }}
              />

              {/* 2. Soft Volumetric Radiance under the baseline */}
              <span
                className="absolute -bottom-5 left-0 right-0 h-10 pointer-events-none block blur-md"
                style={{
                  background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(178, 210, 52, 0.55), transparent 70%)",
                }}
              />

              {/* 3. Primary Optical Starburst Hotspot */}
              <span className="absolute -bottom-1 right-1 sm:right-6 pointer-events-none flex items-center justify-center">
                {/* Intense White Core */}
                <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white shadow-[0_0_12px_#FFFFFF,0_0_28px_#B2D234,0_0_60px_#B2D234] block" />
                {/* Horizontal Flare Ray */}
                <span className="absolute w-20 sm:w-40 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_10px_#B2D234] block" />
                {/* Vertical Flare Ray */}
                <span className="absolute h-10 sm:h-16 w-[1.5px] bg-gradient-to-b from-transparent via-white to-transparent opacity-85 shadow-[0_0_8px_#B2D234] block" />
                {/* Subtle 45-degree Starburst Rays */}
                <span className="absolute w-12 sm:w-20 h-[1px] rotate-45 bg-gradient-to-r from-transparent via-[#C5EB2A] to-transparent opacity-65 block" />
                <span className="absolute w-12 sm:w-20 h-[1px] -rotate-45 bg-gradient-to-r from-transparent via-[#C5EB2A] to-transparent opacity-65 block" />
              </span>

              {/* 4. Secondary Soft Flare Hotspot */}
              <span className="absolute -bottom-1 left-[18%] pointer-events-none flex items-center justify-center">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/95 shadow-[0_0_10px_#FFFFFF,0_0_22px_#B2D234,0_0_45px_rgba(178,210,52,0.9)] block" />
                <span className="absolute w-16 sm:w-28 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80 block" />
              </span>
            </span>
          </motion.h1>

          {/* Subtitle / Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl mb-6 sm:mb-10 text-balance ${isLight
              ? "text-[#162208] drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]"
              : "text-neutral-300"
              }`}
          >
            A new era of creativity, innovation and possibilities.<br className="hidden sm:inline" />
            Let&apos;s build something extraordinary together.
          </motion.p>

          {/* Primary Action Button: Explore More → in Logo Green (#B2D234) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:w-auto"
          >
            <button
              onClick={onStartFree}
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#B2D234] text-[#050505] font-semibold text-sm sm:text-base hover:bg-[#c5eb2a] shadow-[0_0_30px_rgba(178,210,52,0.55),0_0_60px_rgba(178,210,52,0.25)] hover:shadow-[0_0_45px_rgba(178,210,52,0.85)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <span>Explore More</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
