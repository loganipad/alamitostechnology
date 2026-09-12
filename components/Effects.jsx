'use client';

import { useEffect } from 'react';

// Scroll reveal. Progressive enhancement: the `js` class is only added once
// React runs, so every .rv element stays visible if JavaScript never loads.
// Respects the reduced-motion setting by revealing everything at once.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const els = Array.from(document.querySelectorAll('.rv'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
