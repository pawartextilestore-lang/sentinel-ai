import React from "react";
import HeroSection from "./HeroSection";

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-hero-bg">
      <HeroSection onNavigate={onNavigate} />
    </div>
  );
}
