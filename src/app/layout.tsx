import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from '@/components/layout/ClientLayout';

export const metadata: Metadata = {
  title: 'Pallabi Kar | Full-stack Engineer & AI Specialist',
  description: 'Portfolio of Pallabi Kar, a Full-stack Engineer and AI Specialist focused on building intelligent, scalable systems and immersive digital experiences.',
  keywords: ['Full-stack Developer', 'AI Engineering', 'Next.js', 'React', 'Machine Learning', 'Portfolio'],
  authors: [{ name: 'Pallabi Kar' }],
  openGraph: {
    title: 'Pallabi Kar | Full-stack Engineer & AI Specialist',
    description: 'Building smart systems and sophisticated digital experiences.',
    url: 'https://pallabikar.com',
    siteName: 'Pallabi Kar Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pallabi Kar | Portfolio',
    description: 'Full-stack Engineer & AI Specialist',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-background text-foreground relative">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
