import React, { useRef, useLayoutEffect, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  initialOpacity?: number;
  scale?: number;
  threshold?: number;
  delay?: number;
  duration?: number;
  ease?: string;
  blur?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits – AnimatedContent
 * GSAP + ScrollTrigger powered scroll-reveal with blur, scale, slide.
 */
const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 80,
  direction = 'vertical',
  reverse = false,
  initialOpacity = 0,
  scale = 1,
  threshold = 0.15,
  delay = 0,
  duration = 0.9,
  ease = 'power3.out',
  blur = 8,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const d = reverse ? -distance : distance;
    const x = direction === 'horizontal' ? d : 0;
    const y = direction === 'vertical' ? d : 0;

    gsap.set(el, {
      opacity: initialOpacity,
      x,
      y,
      scale,
      filter: blur > 0 ? `blur(${blur}px)` : 'none',
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: `top bottom-=${threshold * 100}%`,
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration,
          delay,
          ease,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [distance, direction, reverse, initialOpacity, scale, threshold, delay, duration, ease, blur]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default AnimatedContent;
