import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * TextBlurFade Component (Aceternity UI Style)
 * 
 * Reveals text word-by-word with a smooth cinematic blur fade-in animation.
 * Each word transitions from blurred and translated to sharp focus.
 * Respects prefers-reduced-motion for accessibility.
 *
 * @param {Object} props
 * @param {string} [props.text] - Plain text to animate word-by-word
 * @param {Array<{ text: string, className?: string, wrapperClassName?: string }>} [props.segments] - Structured text segments
 * @param {Array<string | { text: string, className?: string }>} [props.words] - Explicit words array
 * @param {string} [props.className] - Container className
 * @param {string} [props.wordClassName] - Default word className
 * @param {string} [props.as='h1'] - HTML tag to render (h1, h2, p, div, span)
 * @param {number} [props.delay=0.1] - Initial delay in seconds before animation begins
 * @param {number} [props.staggerDelay=0.08] - Delay in seconds between each word
 * @param {number} [props.duration=0.45] - Animation duration per word
 * @param {string} [props.blur='8px'] - Initial blur intensity
 * @param {number} [props.yOffset=8] - Initial vertical translation offset in pixels
 * @param {boolean} [props.once=true] - Whether the animation runs only once when entering viewport
 */
export default function TextBlurFade({
  text,
  segments,
  words,
  className,
  wordClassName,
  as = 'h1',
  delay = 0.1,
  staggerDelay = 0.08,
  duration = 0.45,
  blur = '8px',
  yOffset = 8,
  once = true,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();

  // Motion variants for each word
  const wordVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          filter: `blur(${blur})`,
          y: yOffset,
        },
    visible: (customIndex) => ({
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.15 : duration,
        delay: shouldReduceMotion ? 0 : delay + customIndex * staggerDelay,
        ease: [0.25, 0.4, 0.25, 1],
      },
      transitionEnd: {
        filter: 'none',
      },
    }),
  };

  // Determine the Motion tag to render
  const MotionTag = motion[as] || motion.h1;

  // Render Strategy A: Structured Segments (multi-colored/multi-styled headlines)
  if (segments && Array.isArray(segments) && segments.length > 0) {
    let globalIndex = 0;
    const preparedSegments = segments.map((seg) => {
      const segWords = (seg.text || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      const mappedWords = segWords.map((word) => ({
        word,
        index: globalIndex++,
        className: seg.className,
      }));

      return {
        ...seg,
        words: mappedWords,
      };
    });

    return (
      <MotionTag
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-20px' }}
        {...rest}
      >
        {preparedSegments.map((segment, segIdx) => {
          const wordsContent = (
            <React.Fragment key={`seg-content-${segIdx}`}>
              {segment.words.map(({ word, index, className: segClass }, wIdx) => (
                <React.Fragment key={`word-${index}`}>
                  <motion.span
                    custom={index}
                    variants={wordVariants}
                    className={cn('inline-block', segClass, wordClassName)}
                  >
                    {word}
                  </motion.span>
                  {wIdx < segment.words.length - 1 && ' '}
                </React.Fragment>
              ))}
            </React.Fragment>
          );

          if (segment.wrapperClassName) {
            return (
              <React.Fragment key={`seg-wrap-${segIdx}`}>
                {segIdx > 0 && ' '}
                <span className={segment.wrapperClassName}>
                  {wordsContent}
                </span>
              </React.Fragment>
            );
          }

          return (
            <React.Fragment key={`seg-${segIdx}`}>
              {segIdx > 0 && ' '}
              {wordsContent}
            </React.Fragment>
          );
        })}
      </MotionTag>
    );
  }

  // Render Strategy B: Explicit Words Array
  if (words && Array.isArray(words) && words.length > 0) {
    return (
      <MotionTag
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-20px' }}
        {...rest}
      >
        {words.map((item, index) => {
          const wordText = typeof item === 'string' ? item : item.text;
          const wordClass = typeof item === 'object' ? item.className : undefined;

          return (
            <React.Fragment key={`word-${index}`}>
              <motion.span
                custom={index}
                variants={wordVariants}
                className={cn('inline-block', wordClass, wordClassName)}
              >
                {wordText}
              </motion.span>
              {index < words.length - 1 && ' '}
            </React.Fragment>
          );
        })}
      </MotionTag>
    );
  }

  // Render Strategy C: Plain Text String
  const plainWords = (text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-20px' }}
      {...rest}
    >
      {plainWords.map((word, index) => (
        <React.Fragment key={`word-${index}`}>
          <motion.span
            custom={index}
            variants={wordVariants}
            className={cn('inline-block', wordClassName)}
          >
            {word}
          </motion.span>
          {index < plainWords.length - 1 && ' '}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}
