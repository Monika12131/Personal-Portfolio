import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AnimatedText({ text }) {
  const paragraphRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');

  return (
    <p
      ref={paragraphRef}
      className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[850px] mx-auto"
      style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
    >
      {characters.map((char, index) => {
        const charProgress = useTransform(
          scrollYProgress,
          [0, 1],
          [0, 1]
        );

        const charOpacity = useTransform(charProgress, (progress) => {
          const charPosition = index / characters.length;
          const distance = Math.abs(progress - charPosition);
          const threshold = 0.15;

          if (distance < threshold) {
            return 0.2 + (1 - distance / threshold) * 0.8;
          }
          return 0.2;
        });

        return (
          <span key={index} style={{ display: 'inline' }}>
            <motion.span
              style={{
                opacity: charOpacity,
                display: 'inline',
              }}
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}
