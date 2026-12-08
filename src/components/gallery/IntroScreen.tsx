"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface IntroScreenProps {
  visible: boolean;
  onEnter: () => void;
}

export function IntroScreen({ visible, onEnter }: IntroScreenProps) {
  if (!visible) return null;

  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-end pb-14 sm:pb-18 px-4 pointer-events-none bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500">
      <div className="text-center max-w-2xl pointer-events-auto">
        <p
          className="text-[clamp(1.35rem,3.5vw,2.2rem)] text-[#B2D234] leading-none mb-2"
          style={{
            fontFamily: "var(--font-bodoni-72), 'ITC Bodoni 72', Georgia, serif",
            fontStyle: "italic",
            textShadow: "0 0 28px rgba(178, 210, 52, 0.55)",
          }}
        >
          Scroll to Enter Exhibition
        </p>
        <h2 className="font-syne font-black uppercase tracking-tight text-white text-[clamp(2rem,5.2vw,4rem)] leading-none">
          3D VIRTUAL GALLERY
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-neutral-300 font-light max-w-md mx-auto">
          Scroll down to glide inside the 3D gallery walls, or enter free exploration
          mode to walk around any wing.
        </p>
        <button
          type="button"
          onClick={onEnter}
          className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#B2D234] text-black font-syne font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(178,210,52,0.5)] hover:bg-[#D8FF38] hover:scale-[1.03] transition-all cursor-pointer"
        >
          <span>Enter Gallery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
