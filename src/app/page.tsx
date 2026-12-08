"use client";

import { useState } from "react";
import { LoadingProvider, useLoadingState } from "@/hooks/useLoadingState";
import { CinematicLoader } from "@/components/loader/CinematicLoader";
import { BackgroundAnimationSystem } from "@/components/animations/BackgroundAnimationSystem";
import { Navbar } from "@/components/navbar/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { Footer } from "@/components/layout/Footer";
import { CinematicGreenSection } from "@/components/statement/CinematicGreenSection";
import { CinematicPortfolioShowcase } from "@/components/portfolio/CinematicPortfolioShowcase";
import { StepOfWorkSection } from "@/components/cinematic/StepOfWorkSection";
import { AwardsRecognitionSection } from "@/components/awards/AwardsRecognitionSection";
import { ImmersiveVirtualGallery } from "@/components/gallery/ImmersiveVirtualGallery";
import { WatchBuildModal } from "@/components/modals/WatchBuildModal";
import { StartFreeModal } from "@/components/modals/StartFreeModal";
import { ConsultationModal } from "@/components/modals/ConsultationModal";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

function HomeContent() {
  const { isLoading } = useLoadingState();
  const [watchBuildOpen, setWatchBuildOpen] = useState(false);
  const [startFreeOpen, setStartFreeOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Professional");

  const handleOpenStartFree = (planName?: string) => {
    if (planName) setSelectedPlan(planName);
    setStartFreeOpen(true);
  };

  return (
    <SmoothScrollProvider>
      {/* ─── CINEMATIC 1 TO 100 PRELOADER ─── */}
      {isLoading && <CinematicLoader />}

      <div className="relative min-h-screen bg-[#000000] text-[#e5e5e5] overflow-x-clip">
        {/* ─── CONTINUOUS FUTURISTIC BACKGROUND ANIMATION SYSTEM (LAYERED & SCROLL-REACTIVE) ─── */}
        <BackgroundAnimationSystem />

        {/* ─── NAVIGATION BAR ─── */}
        <Navbar
          onStartFree={() => handleOpenStartFree()}
          onOpenConsultation={() => setConsultationOpen(true)}
        />

        {/* ─── MAIN CONTENT SECTIONS (ELEVATED ABOVE BACKGROUND) ─── */}
        <main className="relative z-10">
          {/* ─── 1. HERO SECTION (3D LIGHT RIBBON) ─── */}
          <section id="home" className="relative">
            <HeroSection
              onWatchBuild={() => setWatchBuildOpen(true)}
              onStartFree={() => handleOpenStartFree()}
            />
          </section>

          {/* 2. "ORGANIC VELOCITY. UNBROKEN FLOW." CINEMATIC GREEN FLAME STATEMENT SCREEN */}
          <CinematicGreenSection />

          {/* 3. REFERENCE-MATCH CINEMATIC PORTFOLIO SHOWCASE (9 CARDS) */}
          <div id="case-studies" className="relative">
            <CinematicPortfolioShowcase />
          </div>

          {/* 4. THE STEP-OF-WORK CINEMATIC SECTION (GREEN PHOENIX IN VERTICAL LIGHT BEAM & 4 STAGGERED STEP BOXES) */}
          <div id="services" className="relative">
            <StepOfWorkSection />
          </div>

          {/* 5. AWARDS & RECOGNITIONS SPLIT-VAULT & 3D CAMERA ZOOM SECTION (4 CARDS) */}
          <AwardsRecognitionSection />

          {/* 6. 3D VIRTUAL ART & TECHNOLOGY GALLERY */}
          <ImmersiveVirtualGallery />
        </main>

        {/* ─── FOOTER WITH INTEGRATED GREEN FLAME ANIMATION ─── */}
        <div id="career" className="relative z-10">
          <Footer />
        </div>

        {/* ─── INTERACTIVE MODALS ─── */}
        <WatchBuildModal
          isOpen={watchBuildOpen}
          onClose={() => setWatchBuildOpen(false)}
          onStartFree={() => {
            setWatchBuildOpen(false);
            handleOpenStartFree();
          }}
        />

        <StartFreeModal
          isOpen={startFreeOpen}
          onClose={() => setStartFreeOpen(false)}
          selectedPlan={selectedPlan}
        />

        <ConsultationModal
          isOpen={consultationOpen}
          onClose={() => setConsultationOpen(false)}
        />
      </div>
    </SmoothScrollProvider>
  );
}

export default function Home() {
  return (
    <LoadingProvider>
      <HomeContent />
    </LoadingProvider>
  );
}
