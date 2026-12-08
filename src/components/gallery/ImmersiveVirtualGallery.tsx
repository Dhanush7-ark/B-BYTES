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

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ImmersiveVirtualGallery() {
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

        {/* Smooth Tunnel Exit Fade into the Dark Footer */}
        <div
          ref={exitFadeRef}
          className="absolute inset-0 pointer-events-none z-40 bg-[#000000]"
          style={{ opacity: 0 }}
        />
      </div>
    </section>
  );
}
