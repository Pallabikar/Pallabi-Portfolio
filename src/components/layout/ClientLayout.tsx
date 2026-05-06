'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import PortalTransition from '@/components/ui/PortalTransition';
import CustomCursor from '@/components/ui/CustomCursor';
import Preloader from '@/components/ui/Preloader';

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
      <div className="grainy-overlay" />
      <PortalTransition isTriggered={triggerPortal} />
      <Navbar />
      <main className="relative z-10">{children}</main>
    </>
  );
}
