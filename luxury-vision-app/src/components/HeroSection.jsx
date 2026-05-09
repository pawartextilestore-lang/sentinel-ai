import React, { Suspense, lazy } from "react";

// Lazy load Spline component
const SplineComponent = lazy(() => import("@splinetool/react-spline"));

export default function HeroSection({ onNavigate }) {
  return (
    <section className="relative min-h-screen flex items-end bg-hero-bg overflow-hidden">
      {/* Spline 3D Background */}
      <div className="absolute inset-0">
        <Suspense
          fallback={<div className="absolute inset-0 bg-hero-bg" />}
        >
          <SplineComponent
            scene="https://prod.spline.design/Slk6b8kz3LRlKiyk/scene.splinecode"
            className="w-full h-full"
          />
        </Suspense>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 z-[1] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 pointer-events-none w-full max-w-[90%] sm:max-w-md lg:max-w-2xl px-6 md:px-10 pb-10 md:pb-10 pt-32">
        
        {/* Main Heading */}
        <h1
          className="text-[clamp(3rem,8vw,6rem)] font-bold leading-[1.05] tracking-[-0.05em] text-foreground mb-2 md:mb-4 uppercase opacity-0 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          LUMINA <span className="text-primary">AI</span>
        </h1>

        {/* Subheading */}
        <p
          className="text-foreground/80 text-[clamp(1.125rem,2.5vw,1.875rem)] font-light mb-3 md:mb-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          Visual Intelligence. Locally Private.
        </p>

        {/* Description */}
        <p
          className="text-muted-foreground text-[clamp(0.875rem,1.5vw,1.25rem)] font-light mb-4 md:mb-8 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.55s" }}
        >
          Distill aesthetic intelligence from visual assets. AI-powered image analysis with zero-trust privacy. Local processing, no cloud storage. Master prompts generated instantly.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap gap-3 font-bold opacity-0 animate-fade-up pointer-events-auto"
          style={{ animationDelay: "0.7s" }}
        >
          <button 
            onClick={() => onNavigate?.("lab")}
            className="bg-primary text-primary-foreground px-6 py-3 md:px-8 md:py-4 text-sm rounded-sm cursor-pointer hover:brightness-110 transition-all active:scale-[0.97]"
          >
            Enter Neural Lab
          </button>
          <button 
            onClick={() => onNavigate?.("vault")}
            className="bg-white text-background px-6 py-3 md:px-8 md:py-4 text-sm rounded-sm cursor-pointer hover:brightness-90 transition-all active:scale-[0.97]"
          >
            View Vault
          </button>
        </div>

        {/* Trust Line */}
        <p
          className="text-muted-foreground/60 text-xs font-light mt-4 md:mt-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.85s" }}
        >
          Enterprise-grade privacy. Local Ollama engine. Zero cloud storage.
        </p>
      </div>
    </section>
  );
}
