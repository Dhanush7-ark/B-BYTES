"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ChevronLeft, ChevronRight, Pause, Play, LayoutGrid, Orbit } from "lucide-react";
import {
  TECH_CATEGORIES,
  TECH_GALLERY_ITEMS,
  TechCategory,
} from "./techGalleryData";

type FilterOption = "All" | TechCategory;
type ViewMode = "gallery3d" | "wall";

export function TechnologiesVirtualGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery3d");
  const [isAutoOrbit, setIsAutoOrbit] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return TECH_GALLERY_ITEMS;
    return TECH_GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  // Mutable animation state for buttery 60fps requestAnimationFrame updates without React re-renders
  const animStateRef = useRef({
    targetRotation: 0,
    currentRotation: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    dragLock: null as "horizontal" | "vertical" | null,
    dragStartRot: 0,
    isHovering: false,
    autoOrbit: true,
    activeIdx: 0,
    stageWidth: 1200,
    mouseX: 0,
    mouseY: 0,
  });

  useEffect(() => {
    animStateRef.current.autoOrbit = isAutoOrbit;
  }, [isAutoOrbit]);

  // Reset gallery angle smoothly when changing category wing
  useEffect(() => {
    animStateRef.current.targetRotation = 0;
    animStateRef.current.currentRotation = 0;
    animStateRef.current.activeIdx = 0;
    setActiveIndex(0);
  }, [activeFilter]);

  // ─── 1. THREE.JS 3D VIRTUAL GALLERY FLOOR & PARTICLE CHAMBER ────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const getSize = () => {
      const box = canvas.parentElement ?? section;
      return {
        w: Math.max(1, Math.round(box.clientWidth || window.innerWidth || 1024)),
        h: Math.max(1, Math.round(box.clientHeight || window.innerHeight || 768)),
      };
    };

    const init = getSize();
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.028);

    const camera = new THREE.PerspectiveCamera(52, init.w / init.h, 0.1, 120);
    camera.position.set(0, 2.8, 12);
    camera.lookAt(0, 0.4, -4);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(init.w, init.h, false);
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    // Architectural perspective gallery grid floor
    const gridHelper = new THREE.GridHelper(64, 44, 0xb2d234, 0x16240c);
    gridHelper.position.y = -2.2;
    const gridMat = gridHelper.material;
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.28;
    }
    scene.add(gridHelper);

    // Glowing virtual rotunda floor ring
    const ringGeo = new THREE.RingGeometry(5.6, 5.72, 72);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xb2d234,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.position.set(0, -2.18, -2);
    scene.add(floorRing);

    const outerRingGeo = new THREE.RingGeometry(9.8, 9.88, 72);
    outerRingGeo.rotateX(-Math.PI / 2);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xd8ff38,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const outerFloorRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerFloorRing.position.set(0, -2.18, -2);
    scene.add(outerFloorRing);

    // Floating ambient gallery particles
    const particleCount = 180;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 32;
      pPositions[i * 3 + 1] = Math.random() * 11 - 2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 28 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc5eb2a,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let lastW = init.w;
    let lastH = init.h;
    const syncSize = () => {
      const { w, h } = getSize();
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas.parentElement ?? section);

    let rafId = 0;
    let visible = false;

    const renderThree = () => {
      syncSize();
      const s = animStateRef.current;
      const targetCamX = s.mouseX * 1.1;
      const targetCamY = 2.8 + s.mouseY * 0.45;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, 0.3, -4);

      particles.rotation.y += 0.0008;
      floorRing.rotation.z += 0.0012;
      outerFloorRing.rotation.z -= 0.0008;
      renderer.render(scene, camera);
    };

    renderThree();

    const loop = () => {
      if (!visible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(loop);
      renderThree();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (rafId === 0) {
            visible = true;
            rafId = requestAnimationFrame(loop);
          }
        } else {
          visible = false;
          if (rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { rootMargin: "250px 0px" }
    );
    io.observe(section);

    return () => {
      io.disconnect();
      ro.disconnect();
      visible = false;
      if (rafId !== 0) cancelAnimationFrame(rafId);
      gridHelper.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  // ─── 2. SMOOTH 3D VIRTUAL GALLERY ROTATION & DEPTH PROJECTION ───────────────
  useEffect(() => {
    if (viewMode !== "gallery3d") return;

    const stageBox = stageBoxRef.current;
    const section = sectionRef.current;
    if (!stageBox || !section) return;

    const updateStageWidth = () => {
      animStateRef.current.stageWidth = stageBox.clientWidth || window.innerWidth || 1024;
    };
    updateStageWidth();
    const ro = new ResizeObserver(updateStageWidth);
    ro.observe(stageBox);

    let rafId = 0;
    let isRunning = false;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      if (!isRunning) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);

      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      const s = animStateRef.current;
      const count = filteredItems.length;
      if (count === 0) return;

      if (s.autoOrbit && !s.isDragging && !s.isHovering) {
        // Gentle museum carousel glide
        s.targetRotation -= dt * 0.24;
      }

      s.currentRotation += (s.targetRotation - s.currentRotation) * 0.1;

      const stepAngle = (Math.PI * 2) / count;
      const w = s.stageWidth;
      const radiusX = w < 640 ? Math.max(210, w * 0.62) : w < 1024 ? 380 : 520;
      const radiusZ = w < 640 ? 230 : w < 1024 ? 350 : 440;

      let closestIdx = 0;
      let bestCos = -Infinity;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = i * stepAngle + s.currentRotation;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        if (cosT > bestCos) {
          bestCos = cosT;
          closestIdx = i;
        }

        // Hide rear-facing hemisphere smoothly to keep the 3D gallery stage clean
        if (cosT < -0.18) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          el.style.transform = `translate3d(${sinT * radiusX}px, 16px, ${cosT * radiusZ - radiusZ}px) rotateY(${(theta * 180) / Math.PI}deg) scale(0.55)`;
          continue;
        }

        const x = sinT * radiusX;
        const z = (cosT - 1) * radiusZ;
        const y = (1 - cosT) * (w < 640 ? 12 : 22);
        const depthNorm = (cosT + 0.18) / 1.18; // 0 .. 1
        const scale = 0.64 + 0.36 * depthNorm;
        const opacity = Math.min(1, Math.max(0.18, Math.pow(depthNorm, 1.25)));
        const zIndex = Math.round(depthNorm * 100);
        const rotDeg = (-sinT * 26).toFixed(2);

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = cosT > 0.25 ? "auto" : "none";
        el.style.zIndex = `${zIndex}`;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotDeg}deg) scale(${scale.toFixed(3)})`;
      }

      if (closestIdx !== s.activeIdx) {
        s.activeIdx = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!isRunning) {
            isRunning = true;
            lastTimestamp = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        } else {
          isRunning = false;
          if (rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { rootMargin: "250px 0px" }
    );
    io.observe(section);

    return () => {
      io.disconnect();
      ro.disconnect();
      isRunning = false;
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [filteredItems, viewMode]);

  const rotateToIndex = (targetIdx: number) => {
    const count = filteredItems.length;
    if (count === 0) return;
    const step = (Math.PI * 2) / count;
    const desired = -targetIdx * step;
    const cur = animStateRef.current.targetRotation;
    // Shortest angular path
    const tau = Math.PI * 2;
    let delta = ((desired - cur) % tau + tau) % tau;
    if (delta > Math.PI) delta -= tau;
    animStateRef.current.targetRotation = cur + delta;
  };

  const stepGallery = (direction: -1 | 1) => {
    const count = filteredItems.length;
    if (count === 0) return;
    const nextIdx = (activeIndex + direction + count) % count;
    rotateToIndex(nextIdx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== "gallery3d") return;
    const s = animStateRef.current;
    s.isDragging = true;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.dragLock = null;
    s.dragStartRot = s.targetRotation;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageBoxRef.current?.getBoundingClientRect();
    if (rect) {
      animStateRef.current.mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      animStateRef.current.mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    const s = animStateRef.current;
    if (!s.isDragging || viewMode !== "gallery3d") return;

    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (!s.dragLock) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        s.dragLock = Math.abs(dx) >= Math.abs(dy) ? "horizontal" : "vertical";
      }
    }
    if (s.dragLock === "horizontal") {
      const sensitivity = s.stageWidth < 640 ? 0.0065 : 0.0042;
      s.targetRotation = s.dragStartRot + dx * sensitivity;
    }
  };

  const handlePointerUp = () => {
    animStateRef.current.isDragging = false;
    animStateRef.current.dragLock = null;
  };

  const focusedItem = filteredItems[activeIndex] ?? filteredItems[0];

  return (
    <section
      ref={sectionRef}
      id="technologies"
      className="relative w-full bg-[#000000] text-neutral-100 py-16 sm:py-24 lg:py-28 overflow-hidden select-none"
    >
      {/* Seamless top atmospheric blend continuing directly out of the closed awards doors */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 65% at 50% 48%, rgba(178, 210, 52, 0.11) 0%, rgba(10, 16, 8, 0.45) 48%, #000000 100%)",
          }}
        />
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <p
            className="text-[clamp(1.65rem,5vw,3.1rem)] text-[#B2D234] leading-none mb-2"
            style={{
              fontFamily: "var(--font-bodoni-72), 'ITC Bodoni 72', Georgia, serif",
              fontStyle: "italic",
              textShadow: "0 0 32px rgba(178, 210, 52, 0.45)",
            }}
          >
            Engineering Architecture
          </p>
          <h2 className="font-syne font-black uppercase tracking-tight text-white text-[clamp(1.85rem,4.6vw,3.8rem)] leading-[0.98]">
            TECHNOLOGY VIRTUAL GALLERY
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-neutral-400 font-light max-w-xl mx-auto">
            Explore our core programming languages, cloud databases, and blockchain protocols
            inside an interactive 3D exhibition hall.
          </p>
        </div>

        {/* Category Wings & View Mode Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {(["All", ...TECH_CATEGORIES] as FilterOption[]).map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                    active
                      ? "bg-[#B2D234] text-black font-bold border-[#B2D234] shadow-[0_0_20px_rgba(178,210,52,0.45)]"
                      : "bg-[#0a0f06]/80 text-neutral-300 border-white/15 hover:border-[#B2D234]/60 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("gallery3d")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                viewMode === "gallery3d"
                  ? "bg-white/10 text-[#B2D234] border-[#B2D234]/60"
                  : "bg-black/60 text-neutral-400 border-white/10 hover:text-white"
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>3D Gallery</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("wall")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                viewMode === "wall"
                  ? "bg-white/10 text-[#B2D234] border-[#B2D234]/60"
                  : "bg-black/60 text-neutral-400 border-white/10 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Wings</span>
            </button>
          </div>
        </div>

        {/* ─── 3D VIRTUAL GALLERY CAROUSEL STAGE ─── */}
        {viewMode === "gallery3d" ? (
          <div>
            <div
              ref={stageBoxRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseEnter={() => {
                animStateRef.current.isHovering = true;
              }}
              onMouseLeave={() => {
                animStateRef.current.isHovering = false;
                handlePointerUp();
              }}
              className="relative w-full h-[330px] sm:h-[390px] md:h-[430px] flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
              style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
            >
              {filteredItems.map((item, index) => {
                const isFocused = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    onClick={() => rotateToIndex(index)}
                    className={`absolute w-[180px] sm:w-[220px] md:w-[245px] h-[230px] sm:h-[275px] md:h-[305px] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-between text-center border backdrop-blur-md transition-[border-color,box-shadow] duration-300 will-change-transform cursor-pointer ${
                      isFocused
                        ? "border-[#B2D234] bg-[#0a1106]/90 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(178,210,52,0.28)]"
                        : "border-white/12 bg-[#060904]/80 shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:border-[#B2D234]/55"
                    }`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Gallery Category Tag */}
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/5 text-[#B2D234] border border-[#B2D234]/30">
                      {item.category}
                    </span>

                    {/* 3D Floating Icon */}
                    <div
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center p-2 rounded-xl bg-black/50 border border-white/10"
                      style={{
                        boxShadow: isFocused
                          ? `0 0 30px ${item.accent}33`
                          : "none",
                      }}
                    >
                      {item.icon}
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <div className="font-syne font-bold text-base sm:text-lg md:text-xl text-white tracking-tight">
                        {item.name}
                      </div>
                      <div className="font-mono text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Gallery Navigation & Active Frame Readout */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="text-center sm:text-left">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#B2D234]">
                  {focusedItem?.category} Wing // {String(activeIndex + 1).padStart(2, "0")} of{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
                <div className="font-syne font-bold text-lg sm:text-xl text-white">
                  {focusedItem?.name}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => stepGallery(-1)}
                  aria-label="Previous technology"
                  className="w-9 h-9 rounded-full border border-white/20 bg-black/70 text-white flex items-center justify-center hover:border-[#B2D234] hover:text-[#B2D234] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoOrbit((v) => !v)}
                  aria-label={isAutoOrbit ? "Pause gallery rotation" : "Resume gallery rotation"}
                  className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-[#B2D234]/40 bg-[#0d1406] text-[#B2D234] font-mono text-[10px] uppercase tracking-wider hover:bg-[#B2D234]/15 transition-colors cursor-pointer"
                >
                  {isAutoOrbit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAutoOrbit ? "Auto Tour" : "Paused"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepGallery(1)}
                  aria-label="Next technology"
                  className="w-9 h-9 rounded-full border border-white/20 bg-black/70 text-white flex items-center justify-center hover:border-[#B2D234] hover:text-[#B2D234] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ─── 3-COLUMN EXHIBITION WALL VIEW (PROGRAMMING / DATABASE / BLOCKCHAIN) ─── */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TECH_CATEGORIES.filter(
              (cat) => activeFilter === "All" || activeFilter === cat
            ).map((cat) => {
              const items = TECH_GALLERY_ITEMS.filter((t) => t.category === cat);
              return (
                <div
                  key={cat}
                  className="rounded-2xl border border-white/10 bg-[#070b04]/85 backdrop-blur-md p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                    <h3 className="font-syne font-bold text-xl sm:text-2xl text-white">
                      {cat}
                    </h3>
                    <span className="font-mono text-[10px] text-[#B2D234] uppercase tracking-widest">
                      {items.length} Techs
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {items.map((tech) => (
                      <div
                        key={tech.id}
                        className="group rounded-xl border border-white/10 bg-black/60 p-3 flex flex-col items-center text-center gap-2 hover:border-[#B2D234]/70 hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          {tech.icon}
                        </div>
                        <span className="font-syne font-semibold text-xs sm:text-sm text-neutral-200 group-hover:text-white">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

