import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, type TargetAndTransition } from 'framer-motion';

interface TextAnimateProps {
  text: string;
  className?: string;
  variant?: 'fadeUp' | 'slide' | 'typewriter' | 'wave';
  stagger?: number;
  once?: boolean;
}

/**
 * React Bits – TextAnimate
 * Character/word level entrance animations.
 */
const TextAnimate: React.FC<TextAnimateProps> = ({
  text,
  className = '',
  variant = 'fadeUp',
  stagger = 0.04,
  once = true,
}) => {
  const chars  = text.split('');
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setVis(true); if (once) obs.disconnect(); }
        else if (!once) setVis(false);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [once]);

  const variants: Record<string, { initial: TargetAndTransition; animate: TargetAndTransition }> = {
    fadeUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
    },
    slide: {
      initial: { opacity: 0, x: -18 },
      animate: { opacity: 1, x: 0 },
    },
    typewriter: {
      initial: { opacity: 0, scaleX: 0 },
      animate: { opacity: 1, scaleX: 1 },
    },
    wave: {
      initial: { opacity: 0, y: 24, rotate: -6 },
      animate: { opacity: 1, y: 0, rotate: 0 },
    },
  };

  const v = variants[variant];

  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 0 }}>
      <AnimatePresence>
        {chars.map((ch, i) => (
          <motion.span
            key={i}
            initial={v.initial}
            animate={vis ? v.animate : v.initial}
            transition={{ duration: 0.45, delay: i * stagger, ease: 'easeOut' }}
            style={{ display: 'inline-block', whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
};

export default TextAnimate;
