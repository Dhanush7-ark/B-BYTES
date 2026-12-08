"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { ArtworkData, ExhibitionWing, ExhibitionWingId } from "./galleryData";
import { GalleryArchitecture } from "./GalleryArchitecture";
import { GalleryWalls } from "./GalleryWalls";
import { ArtworkInteraction } from "./ArtworkInteraction";
import { GalleryCamera } from "./GalleryCamera";
import { FirstPersonController, ManualMoveState } from "./FirstPersonController";

interface GallerySceneProps {
  isGuidedScroll: boolean;
  isDeskView: boolean;
  isTransitioning: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  selectedArtwork: ArtworkData | null;
  targetWing: ExhibitionWing | null;
  yawPitchRef: React.MutableRefObject<{ yaw: number; pitch: number }>;
  manualMoveRef: React.MutableRefObject<ManualMoveState>;
  onSelectArtwork: (artwork: ArtworkData) => void;
  onWingChange: (wing: ExhibitionWingId) => void;
  onTransitionChange: (transitioning: boolean) => void;
  onRequestFreeExplore: () => void;
}

export function GalleryScene({
  isGuidedScroll,
  isDeskView,
  isTransitioning,
  scrollProgressRef,
  selectedArtwork,
  targetWing,
  yawPitchRef,
  manualMoveRef,
  onSelectArtwork,
  onWingChange,
  onTransitionChange,
  onRequestFreeExplore,
}: GallerySceneProps) {
  const freeControlsEnabled =
    !isGuidedScroll && !isDeskView && !isTransitioning && !selectedArtwork;

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.98, 12.0], fov: 56, near: 0.1, far: 95 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="w-full h-full block"
    >
      {/* Crisp Bright White & Green Museum Atmosphere */}
      <color attach="background" args={["#F5F9EE"]} />
      <fog attach="fog" args={["#F5F9EE", 24, 58]} />

      {/* Natural Museum Daylight + Soft Shadows */}
      <ambientLight intensity={1.25} color="#FFFFFF" />
      <hemisphereLight args={["#FFFFFF", "#E4F0D0", 0.65]} />
      <directionalLight
        position={[5, 12, 8]}
        intensity={0.95}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={65}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
      />

      <GalleryArchitecture />
      <GalleryWalls />
      <ArtworkInteraction
        selectedArtwork={selectedArtwork}
        onSelectArtwork={onSelectArtwork}
      />

      <GalleryCamera
        isGuidedScroll={isGuidedScroll}
        isDeskView={isDeskView}
        scrollProgressRef={scrollProgressRef}
        selectedArtwork={selectedArtwork}
        targetWing={targetWing}
        yawPitchRef={yawPitchRef}
        onTransitionChange={onTransitionChange}
        onWingChange={onWingChange}
      />
      <FirstPersonController
        enabled={freeControlsEnabled}
        yawPitchRef={yawPitchRef}
        manualMoveRef={manualMoveRef}
        onWingChange={onWingChange}
        onRequestFreeExplore={onRequestFreeExplore}
      />
    </Canvas>
  );
}
