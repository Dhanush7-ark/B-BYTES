"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  CORRIDOR_HALF_WIDTH,
  CORRIDOR_LENGTH,
  CORRIDOR_Z_START,
  ExhibitionWingId,
  getCorridorFrame,
} from "./galleryData";

export interface ManualMoveState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

interface FirstPersonControllerProps {
  enabled: boolean;
  yawPitchRef: React.MutableRefObject<{ yaw: number; pitch: number }>;
  manualMoveRef: React.MutableRefObject<ManualMoveState>;
  onWingChange: (wing: ExhibitionWingId) => void;
  onRequestFreeExplore?: () => void;
}

const WALL_MARGIN = 0.85;
const EYE_HEIGHT = 1.95;

function clampToCurvedCorridor(x: number, z: number): [number, number] {
  const s = Math.max(0, Math.min(CORRIDOR_LENGTH, CORRIDOR_Z_START - z));
  const clampedZ = CORRIDOR_Z_START - s;
  const frame = getCorridorFrame(s);

  const dx = x - frame.x;
  const dz = clampedZ - frame.z;
  const lateral = dx * frame.rx + dz * frame.rz;
  const maxLat = CORRIDOR_HALF_WIDTH - WALL_MARGIN;
  const safeLat = Math.max(-maxLat, Math.min(maxLat, lateral));

  return [frame.x + frame.rx * safeLat, frame.z + frame.rz * safeLat];
}

export function FirstPersonController({
  enabled,
  yawPitchRef,
  manualMoveRef,
  onWingChange,
  onRequestFreeExplore,
}: FirstPersonControllerProps) {
  const { camera, gl } = useThree();
  const keysRef = useRef<Set<string>>(new Set());
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const targetFovRef = useRef(54);
  const currentWingRef = useRef<ExhibitionWingId>("clients");

  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const eulerRef = useRef(new THREE.Euler(0, 0, 0, "YXZ"));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(
          key
        )
      ) {
        if (!enabled && onRequestFreeExplore) {
          onRequestFreeExplore();
        }
        keysRef.current.add(key);
        if (enabled && key.startsWith("arrow")) e.preventDefault();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      keysRef.current.clear();
    };
  }, [enabled, onRequestFreeExplore]);

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (!enabled) return;
      isDraggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled || !isDraggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      yawPitchRef.current.yaw -= dx * 0.0036;
      yawPitchRef.current.pitch = Math.max(
        -0.55,
        Math.min(0.55, yawPitchRef.current.pitch - dy * 0.0028)
      );
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (!enabled) return;
      targetFovRef.current = Math.max(
        40,
        Math.min(62, targetFovRef.current + e.deltaY * 0.015)
      );
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
    };
  }, [enabled, gl.domElement, yawPitchRef]);

  useFrame((_, delta) => {
    if (!enabled) return;

    const dt = Math.min(0.05, delta);
    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - targetFovRef.current) > 0.05) {
      persp.fov += (targetFovRef.current - persp.fov) * 0.1;
      persp.updateProjectionMatrix();
    }

    eulerRef.current.set(
      yawPitchRef.current.pitch,
      yawPitchRef.current.yaw,
      0,
      "YXZ"
    );
    camera.quaternion.setFromEuler(eulerRef.current);

    const keys = keysRef.current;
    const manual = manualMoveRef.current;

    const moveF =
      (keys.has("w") || keys.has("arrowup") || manual.forward ? 1 : 0) -
      (keys.has("s") || keys.has("arrowdown") || manual.backward ? 1 : 0);
    const moveR =
      (keys.has("d") || keys.has("arrowright") || manual.right ? 1 : 0) -
      (keys.has("a") || keys.has("arrowleft") || manual.left ? 1 : 0);

    if (moveF !== 0 || moveR !== 0) {
      const speed = 5.0;
      forwardVec.current
        .set(0, 0, -1)
        .applyAxisAngle(THREE.Object3D.DEFAULT_UP, yawPitchRef.current.yaw)
        .normalize();
      rightVec.current
        .set(1, 0, 0)
        .applyAxisAngle(THREE.Object3D.DEFAULT_UP, yawPitchRef.current.yaw)
        .normalize();

      const nextX =
        camera.position.x +
        (forwardVec.current.x * moveF + rightVec.current.x * moveR) * speed * dt;
      const nextZ =
        camera.position.z +
        (forwardVec.current.z * moveF + rightVec.current.z * moveR) * speed * dt;

      const [clampedX, clampedZ] = clampToCurvedCorridor(nextX, nextZ);
      camera.position.x = clampedX;
      camera.position.z = clampedZ;
    }

    camera.position.y = EYE_HEIGHT;

    const s = Math.max(0, CORRIDOR_Z_START - camera.position.z);
    let nextWing: ExhibitionWingId = "clients";
    if (s >= 66.5) nextWing = "blockchain";
    else if (s >= 46.0) nextWing = "database";
    else if (s >= 21.5) nextWing = "programming";

    if (nextWing !== currentWingRef.current) {
      currentWingRef.current = nextWing;
      onWingChange(nextWing);
    }
  });

  return null;
}
