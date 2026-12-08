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

function createCurvedSideWallGeometry(
  sStart: number,
  sEnd: number,
  steps: number,
  lateralOffset: number,
  yBottom: number,
  yTop: number,
  flipNormal: boolean
) {
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const s = sStart + (i / steps) * (sEnd - sStart);
    const f = getCorridorFrame(s);
    const wx = f.x + f.rx * lateralOffset;
    const wz = f.z + f.rz * lateralOffset;

    positions.push(wx, yBottom, wz, wx, yTop, wz);

    if (i < steps) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (flipNormal) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function GalleryWalls() {
  const sMax = CORRIDOR_LENGTH + 4;

  const {
    leftWallGeo,
    rightWallGeo,
    leftBaseGeo,
    rightBaseGeo,
    leftCorniceGeo,
    rightCorniceGeo,
    endCapFrame,
  } = useMemo(() => {
    const leftWall = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      -CORRIDOR_HALF_WIDTH,
      0,
      CORRIDOR_WALL_HEIGHT,
      false
    );
    const rightWall = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      CORRIDOR_HALF_WIDTH,
      0,
      CORRIDOR_WALL_HEIGHT,
      true
    );

    const leftBase = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      -CORRIDOR_HALF_WIDTH + 0.02,
      0,
      0.14,
      false
    );
    const rightBase = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      CORRIDOR_HALF_WIDTH - 0.02,
      0,
      0.14,
      true
    );

    const leftCornice = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      -CORRIDOR_HALF_WIDTH + 0.02,
      CORRIDOR_WALL_HEIGHT - 0.1,
      CORRIDOR_WALL_HEIGHT,
      false
    );
    const rightCornice = createCurvedSideWallGeometry(
      0,
      sMax,
      140,
      CORRIDOR_HALF_WIDTH - 0.02,
      CORRIDOR_WALL_HEIGHT - 0.1,
      CORRIDOR_WALL_HEIGHT,
      true
    );

    const endF = getCorridorFrame(sMax);

    return {
      leftWallGeo: leftWall,
      rightWallGeo: rightWall,
      leftBaseGeo: leftBase,
      rightBaseGeo: rightBase,
      leftCorniceGeo: leftCornice,
      rightCorniceGeo: rightCornice,
      endCapFrame: endF,
    };
  }, [sMax]);

  const endRotY = Math.atan2(-endCapFrame.fx, -endCapFrame.fz);

  return (
    <group>
      {/* Left & Right Smooth Curved White Gallery Walls */}
      <mesh geometry={leftWallGeo} receiveShadow>
        <meshStandardMaterial
          color="#FFFFFF"
          roughness={0.82}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={rightWallGeo} receiveShadow>
        <meshStandardMaterial
          color="#FFFFFF"
          roughness={0.82}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Bounty Green (#B2D234) Curved Baseboards */}
      <mesh geometry={leftBaseGeo}>
        <meshStandardMaterial
          color="#9BC41F"
          emissive="#B2D234"
          emissiveIntensity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={rightBaseGeo}>
        <meshStandardMaterial
          color="#9BC41F"
          emissive="#B2D234"
          emissiveIntensity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Bounty Green (#B2D234) Curved Upper Cornice Strips */}
      <mesh geometry={leftCorniceGeo}>
        <meshStandardMaterial
          color="#9BC41F"
          emissive="#B2D234"
          emissiveIntensity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={rightCorniceGeo}>
        <meshStandardMaterial
          color="#9BC41F"
          emissive="#B2D234"
          emissiveIntensity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Open Tunnel Exit Portal Arch at the End of the Corridor */}
      <group
        position={[endCapFrame.x, CORRIDOR_WALL_HEIGHT, endCapFrame.z]}
        rotation={[0, endRotY, 0]}
        scale={[1, CORRIDOR_VAULT_RISE / CORRIDOR_HALF_WIDTH, 1]}
      >
        <torusGeometry args={[CORRIDOR_HALF_WIDTH, 0.12, 12, 40, Math.PI]} />
        <meshStandardMaterial
          color="#B2D234"
          emissive="#B2D234"
          emissiveIntensity={0.85}
          roughness={0.25}
        />
      </group>

      {/* Dark Tunnel Exit Void Plane Beyond the Portal Leading to Footer */}
      <group
        position={[endCapFrame.x, CORRIDOR_WALL_HEIGHT / 2, endCapFrame.z - 2.5]}
        rotation={[0, endRotY, 0]}
      >
        <mesh>
          <planeGeometry args={[CORRIDOR_HALF_WIDTH * 2.2, CORRIDOR_WALL_HEIGHT + 3]} />
          <meshBasicMaterial color="#020302" />
        </mesh>
      </group>
    </group>
  );
}
