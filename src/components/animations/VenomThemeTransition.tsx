"use client";

import { useEffect, useMemo, useRef } from "react";
import type { ThemeMode } from "@/hooks/useTheme";

export interface VenomTransitionState {
  id: number;
  targetTheme: ThemeMode;
  duration: number;
}

interface VenomThemeTransitionProps {
  transition: VenomTransitionState | null;
}

function createRand(seed: number) {
  let s = (seed % 2147483647) || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Shared progress easing matching the video:
 * fast initial emergence followed by smooth, controlled organic diagonal spread.
 */
export function symbioteEase(p: number): number {
  const c = Math.max(0, Math.min(1, p));
  return 1 - Math.pow(1 - c, 1.55);
}

/**
 * Computes the irregular, jagged, feathered organic diagonal tear displacement
 * along perpendicular axis v in [-140, +140] at transition progress p in [0, 1].
 */
function evalOrganicEdgeDisplacement(v: number, p: number, phaseShift: number): number {
  const morph = p * 5.2;
  // Large asymmetrical torn lobes
  const lobe1 = Math.sin(v * 0.042 + phaseShift + morph * 0.45) * 19.0;
  const lobe2 = Math.cos(v * 0.078 - phaseShift * 1.4 - morph * 0.35) * 13.5;

  // Sharp irregular pointed symbiote spikes & branching claws
  const spikeWave1 = Math.sin(v * 0.165 + morph * 0.8 + phaseShift * 0.7);
  const spike1 = Math.sign(spikeWave1) * Math.pow(Math.abs(spikeWave1), 0.48) * 14.5;

  const spikeWave2 = Math.cos(v * 0.29 - morph * 1.1 + phaseShift * 1.9);
  const spike2 = Math.sign(spikeWave2) * Math.pow(Math.abs(spikeWave2), 0.42) * 8.5;

  // Fine torn feather-like splinters along edge
  const feather =
    Math.sin(v * 0.54 + morph * 1.6) * 4.5 +
    Math.cos(v * 0.91 - morph * 1.9 + phaseShift) * 2.4;

  // Envelope tapers displacement smoothly right at start/end so entry & exit finish cleanly
  const edgeFade = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
  const amp = 0.45 + 0.55 * edgeFade;

  return (lobe1 + lobe2 + spike1 + spike2 + feather) * amp;
}

/**
 * Builds 64 CSS `clip-path: polygon(...)` keyframes for `::view-transition-new(root)`,
 * creating a single continuous torn, jagged diagonal boundary sweeping from
 * top-left (0%, 0%) across to bottom-right (100%, 100%) just like the reference video.
 */
export function generateSymbioteClipKeyframes(seed: number, frames = 48): string[] {
  const phaseShift = (seed % 1000) * 0.017;
  const keyframes: string[] = [];
  const sampleCount = 84;
  const vMin = -145;
  const vMax = 145;

  for (let f = 0; f <= frames; f++) {
    const p = f / frames;
    const eased = symbioteEase(p);
    // Diagonal sum u = x% + y% sweeps from -38 (above top-left) to +242 (past bottom-right)
    const frontU = -38 + eased * 280;

    const coords: string[] = [];
    let firstX = 0;
    let firstY = 0;
    let lastX = 0;
    let lastY = 0;

    for (let i = 0; i <= sampleCount; i++) {
      const v = vMin + (i / sampleCount) * (vMax - vMin);
      const deltaU = evalOrganicEdgeDisplacement(v, p, phaseShift);
      const u = frontU + deltaU;
      const x = (u + v) * 0.5;
      const y = (u - v) * 0.5;

      if (i === 0) {
        firstX = x;
        firstY = y;
      }
      if (i === sampleCount) {
        lastX = x;
        lastY = y;
      }
      coords.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
    }

    // Close polygon strictly outside [0..100] x [0..100] around the top-left revealed region
    coords.push(`${lastX.toFixed(2)}% -150%`);
    coords.push(`-150% -150%`);
    coords.push(`-150% ${firstY.toFixed(2)}%`);
    coords.push(`${firstX.toFixed(2)}% ${firstY.toFixed(2)}%`);

    keyframes.push(`polygon(${coords.join(", ")})`);
  }

  return keyframes;
}

interface FragmentSeed {
  v: number;
  uOffset: number;
  size: number;
  rot: number;
  isNewColor: boolean;
  path: string;
}

/**
 * Renders tiny sharp detached organic symbiote fragments hugging the advancing
 * torn diagonal boundary (with subtle SVG turbulence deformation on the fragments only,
 * leaving all website text and elements 100% sharp and untouched).
 */
export function VenomThemeTransition({ transition }: VenomThemeTransitionProps) {
  const fragRefs = useRef<(SVGGElement | null)[]>([]);

  const fragments = useMemo<FragmentSeed[]>(() => {
    if (!transition) return [];
    const rand = createRand(transition.id);
    const items: FragmentSeed[] = [];

    for (let i = 0; i < 34; i++) {
      const v = -95 + rand() * 190;
      // Clustered within +-14 diagonal units right around the torn edge
      const uOffset = (rand() - 0.45) * 26;
      const size = 0.55 + rand() * 1.45; // In 0..100 viewBox units
      const rot = rand() * 360;
      const isNewColor = uOffset > 0;

      // Irregular sharp asymmetrical jagged speck polygon
      const pts: string[] = [];
      const verts = 6 + Math.floor(rand() * 4);
      for (let k = 0; k < verts; k++) {
        const a = (k / verts) * Math.PI * 2;
        const r = k % 2 === 0 ? size * (0.8 + rand() * 0.7) : size * (0.28 + rand() * 0.3);
        pts.push(`${k === 0 ? "M" : "L"} ${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`);
      }
      pts.push("Z");

      items.push({
        v,
        uOffset,
        size,
        rot,
        isNewColor,
        path: pts.join(" "),
      });
    }
    return items;
  }, [transition]);

  useEffect(() => {
    if (!transition || fragments.length === 0) return;

    const phaseShift = (transition.id % 1000) * 0.017;
    const startTime = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const p = Math.min(1, (now - startTime) / transition.duration);
      const eased = symbioteEase(p);
      const frontU = -38 + eased * 280;

      for (let i = 0; i < fragments.length; i++) {
        const g = fragRefs.current[i];
        if (!g) continue;
        const frag = fragments[i];
        const disp = evalOrganicEdgeDisplacement(frag.v, p, phaseShift);
        const u = frontU + disp + frag.uOffset;
        const x = (u + frag.v) * 0.5;
        const y = (u - frag.v) * 0.5;

        const visible = x > -4 && x < 104 && y > -4 && y < 104 ? 1 : 0;
        g.setAttribute(
          "transform",
          `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${(frag.rot + p * 25).toFixed(1)}) scale(${visible})`
        );
      }

      if (p < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [transition, fragments]);

  if (!transition) return null;

  const newColor = transition.targetTheme === "light" ? "#f6f9ee" : "#050505";
  const oldColor = transition.targetTheme === "light" ? "#050505" : "#f6f9ee";

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      style={{ viewTransitionName: "venom-edge-fragments" }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <g>
          {fragments.map((frag, idx) => (
            <g
              key={idx}
              ref={(el) => {
                fragRefs.current[idx] = el;
              }}
              transform="translate(-50, -50) scale(0)"
            >
              <path
                d={frag.path}
                fill={frag.isNewColor ? newColor : oldColor}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
