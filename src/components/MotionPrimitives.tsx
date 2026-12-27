import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  bleed?: boolean;
}

/**
 * Reveals content upward like a rising curtain (bottom-to-top clip-path + translateY).
 * Observes the outer unclipped wrapper with IntersectionObserver so clip-path/transform
 * on the animated child never prevents visibility triggers.
 */
export function CurtainReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.68,
  distance = 36,
  immediate = false,
  bleed = true,
}: CurtainRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || isVisible) return;
    const el = containerRef.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 100) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 100) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0,
        rootMargin: '100px 0px 100px 0px',
      }
    );

    observer.observe(el);

    const onScrollFallback = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollFallback);
      }
    };

    window.addEventListener('scroll', onScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, [immediate, isVisible]);

  const initial = {
    clipPath: 'inset(100% 0% 0% 0%)',
    y: distance,
    opacity: 0,
  };

  const revealed = {
    clipPath: 'inset(0% 0% 0% 0%)',
    y: 0,
    opacity: 1,
  };

  const bleedClasses = bleed ? 'py-2 -my-2 px-1 -mx-1' : '';

  return (
    <div ref={containerRef} className={`overflow-hidden ${bleedClasses} ${className}`}>
      <motion.div
        initial={immediate ? initial : false}
        animate={isVisible ? revealed : initial}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  scaleRange?: [number, number];
}

/**
 * Scroll-linked parallax wrapper that moves smoothly along the Y axis as the user scrolls.
 * Defaults to a slight overscan scale so Y displacement never exposes container edges.
 */
export function ParallaxLayer({
  children,
  className = '',
  offset = 24,
  scaleRange = [1.12, 1.08],
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
