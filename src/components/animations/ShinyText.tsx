import { useEffect, useRef } from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number; // px/sec
  color?: string;
}

/**
 * React Bits – ShinyText
 * Animated shimmer highlight that sweeps across text.
 */
const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
  speed = 3,
  color = 'var(--gold)',
}) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<number>(0);
  const posRef  = useRef(-100);

  useEffect(() => {
    const span = spanRef.current;
    if (!span) return;
    let start: number | null = null;
    const W = 200; // shimmer width in px

    const animate = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      posRef.current = ((elapsed / 1000) * speed * 100) % (100 + W);
      const p = posRef.current - W;
      span.style.backgroundImage =
        `linear-gradient(105deg, transparent ${p}%, ${color}88 ${p + W / 2}%, transparent ${p + W}%)`;
      span.style.webkitBackgroundClip = 'text';
      span.style.backgroundClip = 'text';
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [speed, color]);

  return (
    <span
      ref={spanRef}
      className={className}
      style={{ display: 'inline-block', color: 'transparent', backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text' }}
    >
      {text}
    </span>
  );
};

export default ShinyText;
