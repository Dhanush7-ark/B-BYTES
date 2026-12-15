"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  VenomThemeTransition,
  generateSymbioteClipKeyframes,
  type VenomTransitionState,
} from "@/components/animations/VenomThemeTransition";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: (event?: React.MouseEvent) => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});

const TRANSITION_DURATION_MS = 1850;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [transition, setTransition] = useState<VenomTransitionState | null>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bb-theme");
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
        document.documentElement.classList.remove("dark", "light");
        document.documentElement.classList.add(saved);
        document.documentElement.style.colorScheme = saved;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const applyThemeDom = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(mode);
    document.documentElement.style.colorScheme = mode;
    try {
      window.localStorage.setItem("bb-theme", mode);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(
    (_event?: React.MouseEvent) => {
      if (isTransitioningRef.current) return;
      const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      if (typeof doc.startViewTransition !== "function") {
        applyThemeDom(nextTheme);
        return;
      }

      isTransitioningRef.current = true;
      const seedId = Date.now();
      const vtState: VenomTransitionState = {
        id: seedId,
        targetTheme: nextTheme,
        duration: TRANSITION_DURATION_MS,
      };
      const keyframes = generateSymbioteClipKeyframes(seedId, 48);
      document.documentElement.classList.add("venom-vt-capturing");

      const vt = doc.startViewTransition(() => {
        flushSync(() => {
          setTransition(vtState);
          applyThemeDom(nextTheme);
        });
      });

      vt.ready
        .then(() => {
          document.documentElement.classList.remove("venom-vt-capturing");
          const anim = document.documentElement.animate(
            { clipPath: keyframes },
            {
              duration: TRANSITION_DURATION_MS,
              easing: "linear",
              fill: "forwards",
              pseudoElement: "::view-transition-new(root)",
            }
          );
          return anim.finished;
        })
        .catch(() => {
          document.documentElement.classList.remove("venom-vt-capturing");
        })
        .finally(() => {
          document.documentElement.classList.remove("venom-vt-capturing");
          setTransition(null);
          isTransitioningRef.current = false;
        });
    },
    [theme, applyThemeDom]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: applyThemeDom }}>
      {children}
      <VenomThemeTransition transition={transition} />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
