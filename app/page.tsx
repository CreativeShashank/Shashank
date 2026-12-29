'use client';

import { useEffect } from 'react';
import './responsive.css';
import '../components/about/about.css';
import { MotionConfig } from 'framer-motion';
import { ReferenceHero } from '@/components';
import { VideoWall } from '@/components';
import { PhotoShotsSection } from '@/components';
import { JourneySection } from '@/components';
import { BookingSection } from '@/components';
import { SiteFooter } from '@/components';
import { SiteNav } from '@/components';
import { ScrollProgress } from '@/components';
import { AboutSection } from '@/components';

export default function Home() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <SiteNav />
      <main id="main">
        <ReferenceHero cta={<div className="hero-ctas"><a className="button light" href="#booking">Book a call<span className="button-dot" /></a><a className="button light cv-button" href="/shashank-keshari-cv.pdf" download>Download CV<span className="button-dot" /></a></div>} />
        <VideoWall />
        <PhotoShotsSection />
        <JourneySection />
        <AboutSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
