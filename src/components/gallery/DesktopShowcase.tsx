"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

/**
 * Creates a crisp live preview texture displayed on the 3D desktop monitor
 * showing the interactive dark obsidian & neon lime virtual gallery inside.
 */
function createMonitorGalleryPreviewTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#040603";
  ctx.fillRect(0, 0, 1024, 576);

  // Perspective corridor lines
  ctx.strokeStyle = "rgba(178, 210, 52, 0.32)";
  ctx.lineWidth = 2;
  const vpX = 512;
  const vpY = 260;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(vpX + i * 24, vpY + 40);
    ctx.lineTo(vpX + i * 130, 576);
    ctx.stroke();
  }

  // Glowing museum wall frames inside the monitor
  const frames = [
    { x: 140, y: 155, w: 140, h: 195, color: "#B2D234" },
    { x: 432, y: 170, w: 160, h: 165, color: "#D8FF38" },
    { x: 744, y: 155, w: 140, h: 195, color: "#B2D234" },
  ];
  frames.forEach((f) => {
    ctx.fillStyle = "#0d1309";
    ctx.fillRect(f.x, f.y, f.w, f.h);
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 3;
    ctx.strokeRect(f.x, f.y, f.w, f.h);
  });

  // Top minimal HUD inside monitor screen
  ctx.fillStyle = "#B2D234";
  ctx.font = "700 20px monospace";
  ctx.textAlign = "left";
  ctx.fillText("BOUNTY BYTES // 3D VIRTUAL GALLERY", 44, 54);

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = "500 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("LIVE INTERACTIVE 3D EXHIBITION", 512, 488);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface DesktopShowcaseProps {
  onEnterGallery: () => void;
}

export function DesktopShowcase({ onEnterGallery }: DesktopShowcaseProps) {
  const screenTexture = useMemo(() => createMonitorGalleryPreviewTexture(), []);

  return (
    <group position={[0, 0, 16.0]}>
      {/* Dark studio floor under desk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0.5]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#050703" roughness={0.35} metalness={0.3} />
      </mesh>

      {/* Wooden Desk Top */}
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.08, 1.55]} />
        <meshStandardMaterial color="#4a2e1b" roughness={0.62} metalness={0.08} />
      </mesh>

      {/* Desk Legs (Matte Obsidian Steel) */}
      {[
        [-1.55, 0.44, -0.64],
        [1.55, 0.44, -0.64],
        [-1.55, 0.44, 0.64],
        [1.55, 0.44, 0.64],
      ].map(([lx, ly, lz], idx) => (
        <mesh key={idx} position={[lx, ly, lz]} castShadow>
          <boxGeometry args={[0.08, 0.88, 0.08]} />
          <meshStandardMaterial color="#10130d" roughness={0.4} metalness={0.8} />
        </mesh>
      ))}

      {/* Obsidian Desk Mat */}
      <mesh position={[0, 0.963, 0.16]} receiveShadow>
        <boxGeometry args={[1.65, 0.008, 0.72]} />
        <meshStandardMaterial color="#0c1008" roughness={0.85} />
      </mesh>

      {/* Widescreen Desktop Monitor */}
      <group
        position={[0, 1.58, -0.25]}
        onClick={(e) => {
          e.stopPropagation();
          onEnterGallery();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Stand Neck & Base */}
        <mesh position={[0, -0.45, -0.05]} castShadow>
          <boxGeometry args={[0.14, 0.42, 0.08]} />
          <meshStandardMaterial color="#181c14" roughness={0.35} metalness={0.85} />
        </mesh>
        <mesh position={[0, -0.61, 0.04]} castShadow>
          <boxGeometry args={[0.56, 0.03, 0.34]} />
          <meshStandardMaterial color="#181c14" roughness={0.35} metalness={0.85} />
        </mesh>

        {/* Monitor Chassis */}
        <mesh castShadow>
          <boxGeometry args={[1.92, 1.08, 0.06]} />
          <meshStandardMaterial color="#12160e" roughness={0.3} metalness={0.75} />
        </mesh>

        {/* Subtle Neon Lime Monitor Bezel Accent */}
        <mesh position={[0, -0.525, 0.032]}>
          <boxGeometry args={[0.12, 0.014, 0.01]} />
          <meshBasicMaterial color="#B2D234" />
        </mesh>

        {/* Live 3D Gallery Screen */}
        <mesh position={[0, 0, 0.033]}>
          <planeGeometry args={[1.82, 0.98]} />
          <meshBasicMaterial map={screenTexture} />
        </mesh>
      </group>

      {/* Mechanical Keyboard */}
      <group position={[-0.14, 0.985, 0.16]} rotation={[0.04, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.74, 0.035, 0.26]} />
          <meshStandardMaterial color="#141910" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Subtle Lime Backlight Strip */}
        <mesh position={[0, 0.019, 0]}>
          <boxGeometry args={[0.68, 0.008, 0.2]} />
          <meshStandardMaterial
            color="#1c2216"
            emissive="#B2D234"
            emissiveIntensity={0.22}
          />
        </mesh>
      </group>

      {/* Ergonomic Wireless Mouse */}
      <mesh position={[0.46, 0.99, 0.18]} castShadow>
        <boxGeometry args={[0.11, 0.045, 0.19]} />
        <meshStandardMaterial color="#181d13" roughness={0.35} metalness={0.65} />
      </mesh>

      {/* Small Decorative Plant on Right Corner */}
      <group position={[1.22, 0.96, -0.22]}>
        {/* Matte Ceramic Pot */}
        <mesh position={[0, 0.11, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.1, 0.22, 16]} />
          <meshStandardMaterial color="#191e15" roughness={0.75} />
        </mesh>
        {/* Soil */}
        <mesh position={[0, 0.21, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.02, 16]} />
          <meshStandardMaterial color="#1d140c" roughness={0.95} />
        </mesh>
        {/* Low-Poly Botanical Leaves */}
        {[0, 1.1, 2.2, 3.3, 4.4, 5.4].map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.08, 0.3 + (i % 2) * 0.05, Math.sin(angle) * 0.08]}
            rotation={[0.35, angle, 0.45]}
            castShadow
          >
            <coneGeometry args={[0.055, 0.22, 5]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#47A248" : "#8CC84B"} roughness={0.55} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

