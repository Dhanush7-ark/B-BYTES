"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArtworkData,
  ExhibitionWing,
  ExhibitionWingId,
} from "./galleryData";
import { GalleryScene } from "./GalleryScene";
import { GalleryUI } from "./GalleryUI";
import { ArtworkInformationPanel } from "./ArtworkInformationPanel";
import { ManualMoveState } from "./FirstPersonController";
import { useTheme } from "@/hooks/useTheme";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ImmersiveVirtualGallery() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const exitFadeRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [isGuidedScroll, setIsGuidedScroll] = useState(true);
  const [isDeskView, setIsDeskView] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkData | null>(null);
  const [activeWingId, setActiveWingId] = useState<ExhibitionWingId>("clients");
  const [targetWing, setTargetWing] = useState<ExhibitionWing | null>(null);

  const yawPitchRef = useRef({ yaw: 0, pitch: 0 });
  const manualMoveRef = useRef<ManualMoveState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  // Pin the 3D Virtual Gallery stage and drive forward center-corridor travel while scrolling
  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: stage,
        pinSpacing: true,
        refreshPriority: 0,
        anticipatePin: 1,
        scrub: 0.85,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (exitFadeRef.current) {
            const fade = Math.max(0, Math.min(1, (self.progress - 0.88) / 0.12));
            exitFadeRef.current.style.opacity = fade.toFixed(3);
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleSelectWing = (wing: ExhibitionWing) => {
    setSelectedArtwork(null);
    setIsDeskView(false);
    setActiveWingId(wing.id);
    if (containerRef.current && isGuidedScroll) {
      const progress = Math.min(1, Math.max(0, wing.corridorS / 84.0));
      const top =
        containerRef.current.offsetTop +
        (containerRef.current.offsetHeight - window.innerHeight) * progress;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      setTargetWing({ ...wing });
    }
  };

  const handleToggleExploreMode = () => {
    setSelectedArtwork(null);
    setTargetWing(null);
    setIsDeskView(false);
    setIsGuidedScroll((prev) => !prev);
  };

  return (
    <section
      ref={containerRef}
      id="technologies"
      className="relative w-full h-[560vh] bg-[#F5F9EE] select-none"
    >
      <div
        ref={stageRef}
        className="w-full h-[100dvh] overflow-hidden relative bg-[#F5F9EE]"
      >
        <GalleryScene
          isGuidedScroll={isGuidedScroll}
          isDeskView={isDeskView}
          isTransitioning={isTransitioning}
          scrollProgressRef={scrollProgressRef}
          selectedArtwork={selectedArtwork}
          targetWing={targetWing}
          yawPitchRef={yawPitchRef}
          manualMoveRef={manualMoveRef}
          onSelectArtwork={(art) => {
            setIsDeskView(false);
            setIsGuidedScroll(false);
            setSelectedArtwork(art);
          }}
          onWingChange={setActiveWingId}
          onTransitionChange={setIsTransitioning}
          onRequestFreeExplore={() => {
            setIsDeskView(false);
            setIsGuidedScroll(false);
          }}
        />

        <GalleryUI showHud={true} activeWingId={activeWingId} />

        <ArtworkInformationPanel
          artwork={selectedArtwork}
          onClose={() => {
            setSelectedArtwork(null);
            setIsGuidedScroll(true);
          }}
        />

        {/* Full-Viewport 3D Bounty Bytes Logo Stage (Tunnel Exit into Footer) */}
        <div
          ref={exitFadeRef}
          className={`absolute inset-0 pointer-events-none z-40 flex flex-col items-center justify-center overflow-hidden ${
            isLight ? "bg-[#f6f9ee]" : "bg-[#000000]"
          }`}
          style={{ opacity: 0 }}
        >
          {/* Full-screen ambient radial glow & architectural perspective rings */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(178, 210, 52, 0.24) 0%, rgba(246, 249, 238, 0.9) 65%, #f6f9ee 100%)"
                : "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(178, 210, 52, 0.22) 0%, rgba(0, 0, 0, 0.92) 65%, #000000 100%)",
            }}
          />
          <div className="absolute w-[90vmin] h-[90vmin] rounded-full border border-[#B2D234]/20 pointer-events-none" />
          <div className="absolute w-[64vmin] h-[64vmin] rounded-full border border-[#B2D234]/30 pointer-events-none" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#B2D234]/35 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#B2D234]/25 to-transparent pointer-events-none" />

          <div
            className="relative z-10 w-full h-full flex items-center justify-center p-6 sm:p-12"
            style={{
              perspective: "1100px",
            }}
          >
            <img
              src="/logo.png"
              alt="Bounty Bytes Logo"
              className="w-[88vw] max-w-[960px] max-h-[76vh] h-auto object-contain select-none"
              style={{
                transform: "rotateX(10deg) rotateY(-6deg)",
                filter: isLight
                  ? "drop-shadow(0 12px 26px rgba(22, 34, 8, 0.32)) drop-shadow(0 0 42px rgba(178, 210, 52, 0.45))"
                  : "drop-shadow(0 20px 45px rgba(178, 210, 52, 0.45))",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
