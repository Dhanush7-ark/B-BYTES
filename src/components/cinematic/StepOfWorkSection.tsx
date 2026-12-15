"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { CinematicPhoenixBeamCanvas } from "./CinematicPhoenixBeamCanvas";

export function StepOfWorkSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Ground smoke travels UP when scrolling down, and DOWN when scrolling up
  const groundSmokeY = useTransform(scrollYProgress, [0, 1], [80, -110]);
  const groundSmokeY2 = useTransform(scrollYProgress, [0, 1], [110, -150]);
  const groundSmokeScale = useTransform(scrollYProgress, [0.3, 1], [0.9, 1.25]);
  const groundSmokeOpacity = useTransform(scrollYProgress, [0.2, 0.7, 1], [0.4, 0.85, 1.0]);

  return (
    <section
      ref={sectionRef}
      id="step-of-work"
      className="step-of-work relative w-full min-h-fit lg:min-h-[320vh] bg-[#000000] text-neutral-100 select-none overflow-hidden"
    >
      {/* Target anchor for "How it works" navbar link */}
      <div id="workflow" className="absolute -top-12" />

      {/* ═══════════════════════════════════════════════════════════════════
          LAYER A: FULL-WIDTH CINEMATIC PHOENIX BEAM & AMBIENT AURA
          (Mobile & Tablet preserve full wingspan edge-to-edge without cropping!)
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">

        {/* Full-Width Radial Volumetric Radiance */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 65%, rgba(178, 210, 52, 0.25) 0%, rgba(178, 210, 52, 0.07) 45%, rgba(178, 210, 52, 0.02) 75%, transparent 100%)",
            filter: "blur(60px)",
          }}
        />

        {/* Mobile & Tablet Laser Pillar Continuation (Connects vertical beam smoothly from top down to full-width Phoenix) */}
        <div className="lg:hidden absolute top-0 bottom-[18%] left-1/2 -translate-x-1/2 pointer-events-none flex justify-center">
          <div className="w-[3px] h-full bg-gradient-to-b from-transparent via-[#B2D234]/85 to-[#D8FF38]" style={{ boxShadow: "0 0 18px #B2D234, 0 0 42px rgba(178,210,52,0.75)" }} />
          <div className="absolute inset-y-0 w-16 sm:w-24 bg-[radial-gradient(ellipse_at_center,rgba(178,210,52,0.35),transparent_70%)] blur-xl" />
        </div>

        {/* Base Static High-Fidelity Phoenix Beam Pillar (Dark Theme only — avoids double-multiply darkening in Light Theme) */}
        {!isLight && (
          <img
            src="/phoenix-beam-pillar.png"
            alt="Cinematic Green Phoenix in Vertical Light Beam"
            className="absolute bottom-0 lg:top-0 left-0 w-full h-auto lg:h-full object-contain lg:object-cover object-bottom select-none pointer-events-none filter drop-shadow-[0_0_60px_rgba(178,210,52,0.55)]"
            style={{
              mixBlendMode: "screen",
            }}
          />
        )}

        {/* ─── HARDWARE WEBGL: REAL-TIME FLUID SMOKE DYNAMICS ─── */}
        <CinematicPhoenixBeamCanvas
          isLight={isLight}
          className={`absolute bottom-0 lg:top-0 left-0 w-full h-auto lg:h-full object-contain lg:object-cover object-bottom select-none pointer-events-none ${
            isLight ? "" : "filter drop-shadow-[0_0_60px_rgba(178,210,52,0.55)]"
          }`}
          style={{
            mixBlendMode: isLight ? "normal" : "screen",
          }}
        />

        {isLight && (
          <>
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#f6f9ee] to-transparent" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f6f9ee] to-transparent" />
          </>
        )}

        {/* Full-Width Soft Floor Ambient Glow & Reactive Ground Smoke (Travels Up/Down with Scroll) */}
        <div className="absolute bottom-[2vh] sm:bottom-[4vh] left-0 right-0 w-full flex flex-col items-center pointer-events-none z-12 overflow-visible">
          {/* Base Floor Radiance */}
          <div
            className="w-full h-[160px] sm:h-[220px]"
            style={{
              background:
                "radial-gradient(ellipse 95% 70% at 50% 100%, rgba(178, 210, 52, 0.4) 0%, rgba(178, 210, 52, 0.1) 45%, transparent 80%)",
              filter: "blur(35px)",
            }}
          />

          {/* Layer 1: Reactive Floating Ground Smoke */}
          <motion.div
            style={{
              y: groundSmokeY,
              scale: groundSmokeScale,
              opacity: groundSmokeOpacity,
            }}
            className="absolute bottom-4 w-full h-[200px] sm:h-[280px] pointer-events-none"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "radial-gradient(ellipse 90% 65% at 50% 85%, rgba(178, 210, 52, 0.35) 0%, rgba(216, 255, 56, 0.12) 35%, transparent 75%)",
                filter: "blur(45px)",
              }}
            />
          </motion.div>

          {/* Layer 2: Deeper Mist Tendrils */}
          <motion.div
            style={{
              y: groundSmokeY2,
              opacity: groundSmokeOpacity,
            }}
            className="absolute bottom-8 w-full h-[160px] sm:h-[200px] pointer-events-none"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "radial-gradient(ellipse 75% 50% at 50% 90%, rgba(178, 210, 52, 0.28) 0%, rgba(178, 210, 52, 0.08) 40%, transparent 70%)",
                filter: "blur(35px)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 01: THE VISION & DISCOVERY
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-24">

        {/* Top Split Row: Headline on Left/Center, Narrative on Right */}
        <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-6 sm:gap-12">
          {/* Main Headline (.heading-of-step-work) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:max-w-2xl text-left"
          >
            <h2 className="heading-of-step-work font-syne text-xl sm:text-4xl md:text-5xl lg:text-[3.1rem] font-semibold leading-[1.15] sm:leading-[1.12] text-white tracking-tight">
              From the First Idea to the Final Frame Every Step Is Crafted to Create an Unforgettable{" "}
              <span
                className={`font-serif-italic font-normal inline-block text-2xl sm:text-[2.65rem] md:text-[3.25rem] lg:text-[3.5rem] align-baseline ml-1 ${isLight ? "text-[#4d7c0f]" : "text-[#B2D234]"
                  }`}
                style={{
                  fontFamily: 'var(--font-bodoni-72), "ITC Bodoni 72", Georgia, serif',
                  fontStyle: "italic",
                  textShadow: isLight ? "none" : "0 0 35px rgba(178, 210, 52, 0.7)",
                }}
              >
                Digital Experience.
              </span>
            </h2>
          </motion.div>

          {/* Supporting Narrative (.para-for-stepss) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="w-full lg:max-w-md lg:text-right flex flex-col lg:items-end pt-1 sm:pt-2"
          >
            <p className="para-for-stepss text-xs sm:text-sm md:text-base font-sans text-neutral-300 leading-relaxed font-light">
              Every project is approached with intention, not assumptions. Through strategy, design, and development, each stage is carefully crafted to create digital experiences that are visually striking, technically refined, and built to leave a lasting impression.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 02: THE 4 STAGGERED STEP BOXES ALONG THE EXPANDING BEAM
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 min-h-fit lg:min-h-[130vh] w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12 py-8 sm:py-12 lg:py-16 flex flex-col justify-around gap-6 sm:gap-12 md:gap-16 lg:gap-28">

        {/* Step 01: Discovery (Left Side) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full flex justify-start"
        >
          <div
            className={`w-full sm:max-w-md text-left backdrop-blur-md p-5 sm:p-6 rounded-xl border ${isLight
              ? "bg-white/85 border-[#65a30d]/25 shadow-[0_16px_40px_rgba(22,34,8,0.08)]"
              : "bg-[#101704]/60 border-[#B2D234]/20 shadow-[0_0_30px_rgba(178,210,52,0.1)]"
              }`}
          >
            <h3
              className={`font-syne font-bold text-2xl sm:text-3xl md:text-[34px] leading-[1.12] tracking-tight mb-2 sm:mb-3 ${isLight ? "text-[#4d7c0f]" : "text-[#B2D234]"
                }`}
              style={{
                textShadow: isLight ? "none" : "0 0 30px rgba(178, 210, 52, 0.4)",
              }}
            >
              Discovery
            </h3>
            <p className="text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed font-normal">
              Every great story begins with understanding. We explore your vision, audience, and goals to uncover the foundation for an experience that feels authentic and unforgettable.
            </p>
          </div>
        </motion.div>

        {/* Step 02: Creative Direction (Left on Mobile, Right Side on Tablet/Desktop) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full flex justify-start sm:justify-end"
        >
          <div
            className={`w-full sm:max-w-md text-left sm:text-right flex flex-col items-start sm:items-end backdrop-blur-md p-5 sm:p-6 rounded-xl border ${isLight
              ? "bg-white/85 border-[#65a30d]/25 shadow-[0_16px_40px_rgba(22,34,8,0.08)]"
              : "bg-[#101704]/60 border-[#B2D234]/20 shadow-[0_0_30px_rgba(178,210,52,0.1)]"
              }`}
          >
            <h3
              className={`font-syne font-bold text-2xl sm:text-3xl md:text-[34px] leading-[1.12] tracking-tight mb-2 sm:mb-3 ${isLight ? "text-[#4d7c0f]" : "text-[#B2D234]"
                }`}
              style={{
                textShadow: isLight ? "none" : "0 0 30px rgba(178, 210, 52, 0.4)",
              }}
            >
              Creative Direction
            </h3>
            <p className="text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed font-normal text-left sm:text-right">
              Ideas take shape through thoughtful research, wireframes, visual exploration, motion concepts, and design systems. Every decision is intentional, ensuring the experience is both visually compelling and purpose-driven.
            </p>
          </div>
        </motion.div>

        {/* Step 03: Digital Craftsmanship (Left Side) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full flex justify-start"
        >
          <div
            className={`w-full sm:max-w-md text-left backdrop-blur-md p-5 sm:p-6 rounded-xl border ${isLight
              ? "bg-white/85 border-[#65a30d]/25 shadow-[0_16px_40px_rgba(22,34,8,0.08)]"
              : "bg-[#101704]/60 border-[#B2D234]/20 shadow-[0_0_30px_rgba(178,210,52,0.1)]"
              }`}
          >
            <h3
              className={`font-syne font-bold text-2xl sm:text-3xl md:text-[34px] leading-[1.12] tracking-tight mb-2 sm:mb-3 ${isLight ? "text-[#4d7c0f]" : "text-[#B2D234]"
                }`}
              style={{
                textShadow: isLight ? "none" : "0 0 30px rgba(178, 210, 52, 0.4)",
              }}
            >
              Digital Craftsmanship
            </h3>
            <p className="text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed font-normal">
              With strategy and design in place, we transform concepts into immersive digital experiences. Every interaction, animation, and line of code is crafted for performance, accessibility, and lasting impact.
            </p>
          </div>
        </motion.div>

        {/* Step 04: Launch & Evolution (Left on Mobile, Right Side on Tablet/Desktop) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full flex justify-start sm:justify-end"
        >
          <div
            className={`w-full sm:max-w-md text-left sm:text-right flex flex-col items-start sm:items-end backdrop-blur-md p-5 sm:p-6 rounded-xl border ${isLight
              ? "bg-white/85 border-[#65a30d]/25 shadow-[0_16px_40px_rgba(22,34,8,0.08)]"
              : "bg-[#101704]/60 border-[#B2D234]/20 shadow-[0_0_30px_rgba(178,210,52,0.1)]"
              }`}
          >
            <h3
              className={`font-syne font-bold text-2xl sm:text-3xl md:text-[34px] leading-[1.12] tracking-tight mb-2 sm:mb-3 ${isLight ? "text-[#4d7c0f]" : "text-[#B2D234]"
                }`}
              style={{
                textShadow: isLight ? "none" : "0 0 30px rgba(178, 210, 52, 0.4)",
              }}
            >
              Launch & Evolution
            </h3>
            <p className="text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed font-normal text-left sm:text-right">
              A successful launch is only the beginning. We monitor performance, refine the experience, and continuously evolve the product to keep it relevant, engaging, and aligned with your business goals.
            </p>
          </div>
        </motion.div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 03: CINEMATIC GREEN PHOENIX ARRIVAL STAGE
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 min-h-[62vh] sm:min-h-[70vh] lg:min-h-[90vh] w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12 pb-10 sm:pb-16 pointer-events-none" />

    </section>
  );
}
