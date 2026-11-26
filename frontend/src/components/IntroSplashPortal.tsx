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
    }, 250);
  };

  // Ultra-snappy auto-transition into project (~1.2 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      handleDismiss();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      onClick={handleDismiss}
      onPointerDown={handleDismiss}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#040508] cursor-pointer transition-all duration-300 select-none ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      title="Tap anywhere to enter"
    >
      
      {/* Sleek Monochrome Floating 3D Spheres (Pure White Satin on Pitch Black) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Ballpit
          count={50}
          dpr={1.2}
          colors={['#ffffff']}
          material="satin"
          gravity={0}
          drift={0.38}
          minSize={0.55}
          maxSize={1.2}
          wallBounce={0.95}
          bounce={0.85}
          followCursor={true}
          cursorSize={1.2}
          grab={false}
          clickEffect="burst"
          lightColor="#ffffff"
          lightIntensity={1.3}
          exposure={1.1}
          shadows={0.5}
          intro={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Minimal Luxury Project Branding in Center Only */}
      <div className="relative z-10 text-center pointer-events-none px-6">
        
        {/* Brand Wordmark: "cine mind" with Signature Glowing Teal Bar */}
        <div className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white flex items-center justify-center font-display drop-shadow-[0_12px_40px_rgba(0,0,0,0.95)]">
          <span>cine</span>
          <span className="relative ml-1.5 sm:ml-2">
            mind
            <span className="absolute -bottom-1.5 sm:-bottom-2 left-0 right-0 h-[4px] sm:h-[5px] bg-[#00D1B2] rounded-full shadow-[0_0_25px_#00D1B2]" />
          </span>
        </div>

      </div>

    </div>
  );
}
