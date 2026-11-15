import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * 10 official SS Technology rotating headline phrases
 */
export const DEFAULT_HEADLINE_PHRASES = [
  "Precision Engineering.",
  "Quality Equipment.",
  "Trusted Solutions.",
  "Reliable Laboratory Equipment.",
  "Professional Engineering Solutions.",
  "Excellence in Every Product.",
  "Quality You Can Trust.",
  "Complete Workshop Solutions.",
  "Built for Technical Excellence.",
  "Delivering Reliable Equipment.",
];

/**
 * RotatingHeadline Component
 * 
 * Continuously rotates complete headline phrases using a fast, fluid upward
 * sliding transition with a subtle blur-to-sharp effect (Aceternity UI style).
 * 
 * @param {Object} props
 * @param {string[]} [props.phrases] - Array of headline phrases to rotate between
 * @param {number} [props.interval=1300] - Interval between phrase transitions in milliseconds (1–1.5s)
 * @param {number} [props.transitionDuration=0.35] - Duration of the upward sliding transition in seconds
 * @param {string} [props.className] - Typography and styling classes for the headline
 * @param {string} [props.as='h1'] - Semantic HTML tag (default: 'h1')
 * @param {string} [props.minHeightClassName] - Responsive minimum height to prevent layout shifting
 * @param {boolean} [props.respectReducedMotion=true] - Respect user preference for reduced motion
 */
export default function RotatingHeadline({
  phrases = DEFAULT_HEADLINE_PHRASES,
  interval = 1300,
  transitionDuration = 0.35,
  className,
  as: Component = 'h1',
  minHeightClassName = 'min-h-[3.2em] sm:min-h-[2.3em]',
  respectReducedMotion = true,
  ...rest
}) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = respectReducedMotion ? useReducedMotion() : false;

  // Infinite rotating loop timer
  useEffect(() => {
    if (!phrases || phrases.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, interval);

    return () => clearInterval(timer);
  }, [phrases, interval]);

  const currentPhrase = phrases[index] || '';

  // Motion variants: smooth upward sliding transition with subtle blur
  const variants = {
    initial: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: 20,
          filter: 'blur(6px)',
        },
    animate: shouldReduceMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: transitionDuration,
            ease: [0.22, 1, 0.36, 1], // fast, fluid easeOut curve
          },
          transitionEnd: {
            filter: 'none', // ensures 100% crisp subpixel font rendering after settling
          },
        },
    exit: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: -20,
          filter: 'blur(6px)',
          transition: {
            duration: transitionDuration * 0.9,
            ease: [0.22, 1, 0.36, 1],
          },
        },
  };

  return (
    <Component
      className={cn(
        "relative overflow-hidden flex items-start",
        minHeightClassName,
        className
      )}
      {...rest}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full block"
        >
          {currentPhrase}
        </motion.span>
      </AnimatePresence>
    </Component>
  );
}
