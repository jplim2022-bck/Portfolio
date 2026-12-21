"use client";

import { useEffect, useRef } from 'react';

export function useScrollAnimation() {
  const elementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elementsRef.current = Array.from(
      document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale')
    ) as HTMLElement[];

    elementsRef.current.forEach((el) => observer.observe(el));

    return () => {
      elementsRef.current.forEach((el) => observer.unobserve(el));
    };
  }, []);
}
