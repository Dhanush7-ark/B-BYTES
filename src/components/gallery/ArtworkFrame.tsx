"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { ThreeEvent } from "@react-three/fiber";
import { ArtworkData } from "./galleryData";
import { getProceduralArtworkTexture } from "./galleryTextures";

interface ArtworkFrameProps {
  artwork: ArtworkData;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (artwork: ArtworkData) => void;
}

export function ArtworkFrame({
  artwork,
  isSelected,
  isHovered,
  onHover,
  onSelect,
}: ArtworkFrameProps) {
  const [w, h] = artwork.size;
  const [customTexture, setCustomTexture] = useState<THREE.Texture | null>(null);

  const fallbackTexture = useMemo(
    () => getProceduralArtworkTexture(artwork),
    [artwork]
  );

  useEffect(() => {
    if (!artwork.imageUrl) {
      setCustomTexture(null);
      return;
    }
    let mounted = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      artwork.imageUrl,
      (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        setCustomTexture(tex);
      },
      undefined,
      () => {
        if (mounted) setCustomTexture(null);
      }
    );
    return () => {
      mounted = false;
    };
  }, [artwork.imageUrl]);

  const activeTexture = customTexture ?? fallbackTexture;
  const active = isSelected || isHovered;

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(artwork);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onHover(artwork.id);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "auto";
    onHover(null);
  };

  return (
    <group position={artwork.position} rotation={[0, artwork.rotationY, 0]}>
      {/* Soft architectural drop-shadow plate on white curved wall */}
      <mesh position={[0, -0.02, -0.02]} receiveShadow>
        <boxGeometry args={[w + 0.2, h + 0.2, 0.03]} />
        <meshBasicMaterial color="#DCE5CE" transparent opacity={0.7} />
      </mesh>

      {/* Outer Green & Forest Museum Frame */}
      <mesh
        position={[0, 0, 0.015]}
        castShadow
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={[w + 0.14, h + 0.14, 0.05]} />
        <meshStandardMaterial
          color={active ? "#2E4E0B" : "#1F3608"}
          roughness={0.35}
          metalness={0.25}
        />
      </mesh>

      {/* Inner Bounty Green (#B2D234) Bevel Rim */}
      <mesh position={[0, 0, 0.036]}>
        <boxGeometry args={[w + 0.045, h + 0.045, 0.02]} />
        <meshStandardMaterial
          color={active ? "#C5EB2A" : "#B2D234"}
          emissive={active ? "#B2D234" : "#6E8F14"}
          emissiveIntensity={active ? 0.65 : 0.2}
          roughness={0.3}
        />
      </mesh>

      {/* Crisp White Artwork Canvas Plane (MeshBasicMaterial keeps 100% true logo colors without tinting!) */}
      <mesh
        position={[0, 0, 0.05]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={activeTexture} toneMapped={false} />
      </mesh>
    </group>
  );
}
