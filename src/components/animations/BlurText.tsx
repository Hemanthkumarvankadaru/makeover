import { useEffect, useRef, useState, type JSX } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;   // stagger delay per word in ms
  once?: boolean;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * React Bits – BlurText
 * Words appear one-by-one, blurred → sharp, with a slight upward drift.
 */
const BlurText: React.FC<BlurTextProps> = ({
  text,
  className = '',
  delay = 80,
  once = true,
  as: Tag = 'span',
}) => {
  const words = text.split(' ');
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [once]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className} style={{ display: 'inline' }}>
      <AnimatePresence>
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, filter: 'blur(12px)', y: 14 }}
            animate={visible ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
            transition={{ duration: 0.55, delay: i * (delay / 1000), ease: 'easeOut' }}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
          >
            {word}
          </motion.span>
        ))}
      </AnimatePresence>
    </Tag>
  );
};

export default BlurText;
