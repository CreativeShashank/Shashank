'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import './laptop.css';

export default function Laptop({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'waiting' | 'opening' | 'open'>('waiting');

  useEffect(() => {
    if (!scene.current || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('open');
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPhase('opening');
    }, { threshold: 0.18 });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scene} className="laptop-scene" data-phase={phase}
      onFocusCapture={() => setPhase('open')}
      onAnimationEnd={event => {
        if (event.animationName === 'screen-wake') setPhase('open');
      }}>
      <div className="laptop-body">
        <div className="laptop-deck" aria-hidden="true">
          <div className="laptop-keys">{Array.from({ length: 72 }, (_, i) => <i key={i} />)}</div>
          <div className="laptop-pad" />
        </div>
        <div className="laptop-lid">
          <div className="laptop-back" aria-hidden="true" />
          <div className="laptop-display">
            <div className="laptop-camera" aria-hidden="true" />
            {children}
          </div>
        </div>
        <div aria-hidden="true" className="laptop-edge"><i /></div>
      </div>
    </div>
  );
}
