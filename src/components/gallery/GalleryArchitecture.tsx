"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import {
  CORRIDOR_HALF_WIDTH,
  CORRIDOR_LENGTH,
  CORRIDOR_VAULT_RISE,
  CORRIDOR_WALL_HEIGHT,
  getCorridorFrame,
} from "./galleryData";

function createRibbonFloorGeometry(
  sStart: number,
  sEnd: number,
  steps: number,
  offsetLeft: number,
  offsetRight: number,
  y: number
) {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const s = sStart + (i / steps) * (sEnd - sStart);
    const f = getCorridorFrame(s);

    positions.push(
      f.x + f.rx * offsetLeft,
      y,
      f.z + f.rz * offsetLeft,
      f.x + f.rx * offsetRight,
      y,
      f.z + f.rz * offsetRight
    );
    normals.push(0, 1, 0, 0, 1, 0);

    if (i < steps) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}

function createVaultedRoofGeometry(
  sStart: number,
  sEnd: number,
  lengthSteps: number,
  arcSteps: number
) {
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= lengthSteps; i++) {
    const s = sStart + (i / lengthSteps) * (sEnd - sStart);
    const f = getCorridorFrame(s);

    for (let j = 0; j <= arcSteps; j++) {
      // theta from PI (left wall top) to 0 (right wall top)
      const u = j / arcSteps;
      const theta = Math.PI * (1 - u);
      const localOffset = Math.cos(theta) * CORRIDOR_HALF_WIDTH;
      const y = CORRIDOR_WALL_HEIGHT + Math.sin(theta) * CORRIDOR_VAULT_RISE;

      positions.push(
        f.x + f.rx * localOffset,
        y,
        f.z + f.rz * localOffset
      );
    }
  }

  const rowStride = arcSteps + 1;
  for (let i = 0; i < lengthSteps; i++) {
    for (let j = 0; j < arcSteps; j++) {
      const a = i * rowStride + j;
      const b = a + 1;
      const c = a + rowStride;
      const d = c + 1;
      // Face inward/downward toward the gallery floor
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function GalleryArchitecture() {
  const sMin = -9;
  const sMax = CORRIDOR_LENGTH + 4;

  const { floorGeo, leftLineGeo, rightLineGeo, centerLineGeo, roofGeo, skylightGeo, archFrames } =
    useMemo(() => {
      const floor = createRibbonFloorGeometry(
        sMin,
        sMax,
        140,
        -CORRIDOR_HALF_WIDTH - 0.3,
        CORRIDOR_HALF_WIDTH + 0.3,
        0
      );
      const leftLine = createRibbonFloorGeometry(
        0,
        sMax,
        140,
        -CORRIDOR_HALF_WIDTH + 0.45,
        -CORRIDOR_HALF_WIDTH + 0.56,
        0.005
      );
      const rightLine = createRibbonFloorGeometry(
        0,
        sMax,
        140,
        CORRIDOR_HALF_WIDTH - 0.56,
        CORRIDOR_HALF_WIDTH - 0.45,
        0.005
      );
      const centerLine = createRibbonFloorGeometry(0, sMax, 140, -0.04, 0.04, 0.005);

      const roof = createVaultedRoofGeometry(0, sMax, 130, 16);

      // Overhead glowing green skylight strip along the apex of the curved roof
      const skylight = createRibbonFloorGeometry(
        0,
        sMax,
        130,
        -0.38,
        0.38,
        CORRIDOR_WALL_HEIGHT + CORRIDOR_VAULT_RISE - 0.03
      );

      // Green architectural roof arches every 6m along the curved route
      const arches: { x: number; z: number; rotY: number }[] = [];
      for (let s = 3; s <= CORRIDOR_LENGTH; s += 6) {
        const f = getCorridorFrame(s);
        arches.push({
          x: f.x,
          z: f.z,
          rotY: Math.atan2(f.fx, f.fz) + Math.PI,
        });
      }

      return {
        floorGeo: floor,
        leftLineGeo: leftLine,
        rightLineGeo: rightLine,
        centerLineGeo: centerLine,
        roofGeo: roof,
        skylightGeo: skylight,
        archFrames: arches,
      };
    }, [sMin, sMax]);

  return (
    <group>
      {/* Polished White Gallery Corridor Floor */}
      <mesh geometry={floorGeo} receiveShadow>
        <meshStandardMaterial color="#F6F9F0" roughness={0.18} metalness={0.05} />
      </mesh>

      {/* Bounty Green (#B2D234) Floor Guide Strips */}
      <mesh geometry={leftLineGeo}>
        <meshBasicMaterial color="#96BE1E" />
      </mesh>
      <mesh geometry={rightLineGeo}>
        <meshBasicMaterial color="#96BE1E" />
      </mesh>
      <mesh geometry={centerLineGeo}>
        <meshBasicMaterial color="#B2D234" transparent opacity={0.55} />
      </mesh>

      {/* Curved Vaulted White Museum Roof */}
      <mesh geometry={roofGeo}>
        <meshStandardMaterial
          color="#FFFFFF"
          roughness={0.78}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glowing Green & White Crown Skylight Strip */}
      <mesh geometry={skylightGeo}>
        <meshBasicMaterial color="#B2D234" side={THREE.DoubleSide} />
      </mesh>

      {/* Green Structural Roof Arch Ribs */}
      {archFrames.map((arch, idx) => (
        <mesh
          key={idx}
          position={[arch.x, CORRIDOR_WALL_HEIGHT, arch.z]}
          rotation={[0, arch.rotY, 0]}
          scale={[1, CORRIDOR_VAULT_RISE / CORRIDOR_HALF_WIDTH, 1]}
        >
          <torusGeometry args={[CORRIDOR_HALF_WIDTH - 0.03, 0.045, 10, 36, Math.PI]} />
          <meshStandardMaterial
            color="#96BE1E"
            emissive="#B2D234"
            emissiveIntensity={0.25}
            roughness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}
