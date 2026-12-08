"use client";

import React from "react";
import { X } from "lucide-react";
import { ArtworkData } from "./galleryData";

interface ArtworkInformationPanelProps {
  artwork: ArtworkData | null;
  onClose: () => void;
}

export function ArtworkInformationPanel({
  artwork,
  onClose,
}: ArtworkInformationPanelProps) {
  if (!artwork) return null;

  return (
    <div className="absolute right-4 sm:right-8 top-28 sm:top-32 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white/95 backdrop-blur-xl border border-[#8AB318] p-5 sm:p-6 shadow-[0_24px_70px_rgba(25,45,8,0.22)] text-[#182606]">
      <div className="flex items-start justify-between gap-4 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#F2F8E4] text-[#4C6B0D] border border-[#96BE1E]/60 font-semibold">
          {artwork.wing} Wing
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close artwork details"
          className="w-8 h-8 rounded-full border border-neutral-200 bg-white text-neutral-600 flex items-center justify-center hover:border-[#8AB318] hover:text-[#182606] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <h3 className="font-syne font-bold text-xl sm:text-2xl text-[#142006] leading-tight">
        {artwork.title}
      </h3>
      <p className="mt-1 font-mono text-xs text-[#5E7F10] font-semibold">
        {artwork.artist}
      </p>
      <p className="mt-0.5 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
        {artwork.medium} · {artwork.year}
      </p>

      <p className="mt-4 text-xs sm:text-sm text-neutral-700 leading-relaxed">
        {artwork.description}
      </p>

      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full py-2.5 rounded-full bg-[#1F3608] text-[#D8FF38] border border-[#8AB318] font-mono text-[11px] uppercase tracking-wider hover:bg-[#8AB318] hover:text-white font-semibold transition-colors cursor-pointer"
      >
        Resume Corridor Tour
      </button>
    </div>
  );
}
