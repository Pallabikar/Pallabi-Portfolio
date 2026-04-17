'use client';

import React, { useState, useEffect } from 'react';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import PortalTransition from '@/components/ui/PortalTransition';
import CustomCursor from '@/components/ui/CustomCursor';
import Preloader from '@/components/ui/Preloader';

export default function Layout({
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
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-background text-foreground relative">
        <Preloader />
        <CustomCursor />
        <div className="grainy-overlay" />
        <PortalTransition isTriggered={triggerPortal} />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
