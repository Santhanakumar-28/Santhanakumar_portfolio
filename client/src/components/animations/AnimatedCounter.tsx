import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface CounterProps {
  value: string; // e.g., "45+", "12,000+", "7+"
  duration?: number;
}

export const AnimatedCounter: React.FC<CounterProps> = ({ value, duration = 2 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    // Extract numbers from target string
    const numericMatch = value.match(/[\d,]+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const rawNumber = parseInt(numericMatch[0].replace(/,/g, ''), 10);
    const suffix = value.replace(/[\d,]+/, '');

    let startTime: number | null = null;

    const updateCounter = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out
      const currentCount = Math.floor(easeProgress * rawNumber);

      setDisplayValue(`${currentCount.toLocaleString()}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
};
