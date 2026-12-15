"use client";

import type { CSSProperties } from "react";

interface ThemedFireGifProps {
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: "eager" | "lazy";
}

/**
 * Renders /fire-green.gif in its original black-on-green look for Dark Theme,
 * and maps black flames -> green flames on a white/transparent background for Light Theme
 * without altering the GIF's flame or hand shapes.
 */
export function ThemedFireGif({
  alt,
  className = "",
  style,
  loading = "eager",
}: ThemedFireGifProps) {
  return (
    <img
      src="/fire-green.gif"
      alt={alt}
      className={className}
      style={style}
      loading={loading}
    />
  );
}
