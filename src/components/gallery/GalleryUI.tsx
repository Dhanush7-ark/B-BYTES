"use client";

import React from "react";
import { EXHIBITION_WINGS, ExhibitionWingId } from "./galleryData";

interface GalleryUIProps {
  showHud: boolean;
  activeWingId: ExhibitionWingId;
}

export function GalleryUI({ showHud, activeWingId }: GalleryUIProps) {
  if (!showHud) return null;

  const currentWing =
    EXHIBITION_WINGS.find((w) => w.id === activeWingId) ?? EXHIBITION_WINGS[0];

  return (
    <div className="absolute bottom-4 sm:bottom-6 left-4 right-4 z-30 flex justify-center pointer-events-none">
      <div className="px-4 py-1.5 rounded-full bg-[#1F3608] text-white border border-[#B2D234] shadow-md text-center">
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#D8FF38] font-semibold">
          {currentWing.name}
        </span>
      </div>
    </div>
  );
}
