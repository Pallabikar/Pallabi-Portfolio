'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import PortalTransition from '@/components/ui/PortalTransition';
import CustomCursor from '@/components/ui/CustomCursor';
import Preloader from '@/components/ui/Preloader';
import SplashCursor from '@/components/ui/SplashCursor';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [triggerPortal, setTriggerPortal] = useState(false);

  useEffect(() => {
    const handleTrigger = () => {
      setTriggerPortal(true);
      // Reset trigger after animation starts
      setTimeout(() => setTriggerPortal(false), 100);
    };
    window.addEventListener('trigger-portal', handleTrigger);
    return () => window.removeEventListener('trigger-portal', handleTrigger);
  }, []);

  return (
    <>
      <Preloader />
      <CustomCursor />
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />
      <div className="grainy-overlay" />
      <PortalTransition isTriggered={triggerPortal} />
      <Navbar />
      <main className="relative z-10">{children}</main>
    </>
  );
}
