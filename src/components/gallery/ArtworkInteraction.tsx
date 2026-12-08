"use client";

import React, { useState } from "react";
import { ArtworkData, GALLERY_ARTWORKS } from "./galleryData";
import { ArtworkFrame } from "./ArtworkFrame";

interface ArtworkInteractionProps {
  selectedArtwork: ArtworkData | null;
  onSelectArtwork: (artwork: ArtworkData) => void;
}

export function ArtworkInteraction({
  selectedArtwork,
  onSelectArtwork,
}: ArtworkInteractionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group>
      {GALLERY_ARTWORKS.map((artwork) => (
        <ArtworkFrame
          key={artwork.id}
          artwork={artwork}
          isSelected={selectedArtwork?.id === artwork.id}
          isHovered={hoveredId === artwork.id}
          onHover={setHoveredId}
          onSelect={onSelectArtwork}
        />
      ))}
    </group>
  );
}

