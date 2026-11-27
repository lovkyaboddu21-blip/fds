import React, { useState, useEffect } from 'react';
import Ballpit from './Ballpit';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface IntroSplashPortalProps {
  onEnter: () => void;
}

export default function IntroSplashPortal({ onEnter }: IntroSplashPortalProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleDismiss = () => {
    if (isExiting) return;
    audioSynthesizer.playSelectSound();
    setIsExiting(true);
    setTimeout(() => {
      onEnter();
    }, 350);
  };

  // Smooth auto-transition after title reveal & sphere burst (~1.8 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      handleDismiss();
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      onClick={handleDismiss}
      onPointerDown={handleDismiss}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#040508] cursor-pointer transition-all duration-400 select-none ${
        isExiting ? 'opacity-0 scale-108 blur-xs pointer-events-none' : 'opacity-100 scale-100'
      }`}
      title="Tap anywhere to enter"
    >
      
      {/* Sleek Monochrome Floating 3D Spheres (Polished Pearl Gloss on Obsidian) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Ballpit
          count={75}
          dpr={2}
          colors={['#ffffff', '#f8fafc', '#e2e8f0']}
          material="gloss"
          gravity={0}
          drift={0.55}
          depth={3.2}
          minSize={0.42}
          maxSize={1.25}
          wallBounce={0.95}
          bounce={0.88}
          followCursor={true}
          cursorSize={1.35}
          grab={false}
          clickEffect="burst"
          lightColor="#d8fff8"
          lightIntensity={1.6}
          exposure={1.15}
          shadows={0.7}
          intro={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Subtle Ambient Vignette Halo Behind Wordmark */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,5,8,0.65)_0%,transparent_55%)] pointer-events-none" />

      {/* Minimal Luxury Project Branding in Center Only */}
      <div className="relative z-10 text-center pointer-events-none px-6 animate-cinema-reveal">
        
        {/* Brand Wordmark: "CINE MIND" with Animated Glowing Teal Bar */}
        <div className="text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-[0.12em] text-white flex items-center justify-center font-brand drop-shadow-[0_14px_45px_rgba(0,0,0,0.95)]">
          <span>CINE</span>
          <span className="relative ml-3 sm:ml-4">
            MIND
            <span className="animate-teal-sweep absolute -bottom-1.5 sm:-bottom-2 left-0 right-0 h-[4px] sm:h-[5px] bg-[#00D1B2] rounded-full shadow-[0_0_28px_#00D1B2]" />
          </span>
        </div>

      </div>

    </div>
  );
}
