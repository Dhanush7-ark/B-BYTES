"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";
import {
  ArtworkData,
  ExhibitionWing,
  ExhibitionWingId,
  getCorridorFrame,
} from "./galleryData";

interface GalleryCameraProps {
  isGuidedScroll: boolean;
  isDeskView: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  selectedArtwork: ArtworkData | null;
  targetWing: ExhibitionWing | null;
  yawPitchRef: React.MutableRefObject<{ yaw: number; pitch: number }>;
  onTransitionChange: (isTransitioning: boolean) => void;
  onWingChange: (wing: ExhibitionWingId) => void;
}

const TOUR_MAX_S = 95.5;

function wingAtDistance(s: number): ExhibitionWingId {
  if (s < 21.5) return "clients";
  if (s < 46.0) return "programming";
  if (s < 66.5) return "database";
  return "blockchain";
}

export function GalleryCamera({
  isGuidedScroll,
  isDeskView,
  scrollProgressRef,
  selectedArtwork,
  targetWing,
  yawPitchRef,
  onTransitionChange,
  onWingChange,
}: GalleryCameraProps) {
  const { camera, size } = useThree();
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const lookTargetRef = useRef(new THREE.Vector3(0, 1.85, 4.0));
  const desiredPosRef = useRef(new THREE.Vector3(0, 2.0, 12.5));
  const desiredLookRef = useRef(new THREE.Vector3(0, 1.95, 4.0));
  const lastWingRef = useRef<ExhibitionWingId>("clients");

  const animateCameraTo = (
    destPos: [number, number, number],
    destLook: [number, number, number],
    duration = 1.1
  ) => {
    tweenRef.current?.kill();
    onTransitionChange(true);

    const startPos = camera.position.clone();
    const startLook = lookTargetRef.current.clone();
    const endPos = new THREE.Vector3(...destPos);
    const endLook = new THREE.Vector3(...destLook);

    const state = { t: 0 };
    tweenRef.current = gsap.to(state, {
      t: 1,
      duration,
      ease: "power3.inOut",
      onUpdate: () => {
        camera.position.lerpVectors(startPos, endPos, state.t);
        lookTargetRef.current.lerpVectors(startLook, endLook, state.t);
        camera.lookAt(lookTargetRef.current);
      },
      onComplete: () => {
        const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
        yawPitchRef.current.yaw = euler.y;
        yawPitchRef.current.pitch = euler.x;
        onTransitionChange(false);
      },
    });
  };

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  // Zoom smoothly in front of a clicked wall exhibit
  useEffect(() => {
    if (!selectedArtwork) return;

    const [ax, ay, az] = selectedArtwork.position;
    const normalX = Math.sin(selectedArtwork.rotationY);
    const normalZ = Math.cos(selectedArtwork.rotationY);
    const aspect = size.width / Math.max(1, size.height);
    const viewDist = aspect < 0.7 ? 3.55 : aspect < 1.05 ? 3.05 : 2.65;

    animateCameraTo(
      [ax + normalX * viewDist, 2.05, az + normalZ * viewDist],
      [ax, ay, az],
      1.0
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedArtwork]);

  // Jump cleanly down the center of the corridor to a selected wing
  useEffect(() => {
    if (!targetWing) return;
    const cur = getCorridorFrame(targetWing.corridorS);
    const ahead = getCorridorFrame(targetWing.corridorS + 8.0);

    animateCameraTo(
      [cur.x, 1.95, cur.z],
      [ahead.x, 2.05, ahead.z],
      1.2
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetWing]);

  // Continuous forward travel down the exact middle of the curved corridor while scrolling
  useFrame(() => {
    const aspect = size.width / Math.max(1, size.height);
    const targetFov = aspect < 0.65 ? 78 : aspect < 1.05 ? 68 : 56;
    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - targetFov) > 0.1) {
      persp.fov += (targetFov - persp.fov) * 0.12;
      persp.updateProjectionMatrix();
    }

    if (!isGuidedScroll || selectedArtwork || isDeskView) return;

    const p = Math.max(0, Math.min(1, scrollProgressRef.current));
    const s = p * TOUR_MAX_S;

    const cur = getCorridorFrame(s);
    const lookAhead = getCorridorFrame(s + 8.5);

    desiredPosRef.current.set(cur.x, 1.98, cur.z);
    desiredLookRef.current.set(lookAhead.x, 2.05, lookAhead.z);

    camera.position.lerp(desiredPosRef.current, 0.14);
    lookTargetRef.current.lerp(desiredLookRef.current, 0.14);
    camera.lookAt(lookTargetRef.current);

    const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
    yawPitchRef.current.yaw = euler.y;
    yawPitchRef.current.pitch = euler.x;

    const wingNow = wingAtDistance(s + 3.0);
    if (wingNow !== lastWingRef.current) {
      lastWingRef.current = wingNow;
      onWingChange(wingNow);
    }
  });

  return null;
}
