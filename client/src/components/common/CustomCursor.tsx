import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHovered = false;
    let isVisible = false;
    let rafId = 0;

    const update = () => {
      currentX += (mouseX - currentX) * 0.35;
      currentY += (mouseY - currentY) * 0.35;

      const el = ringRef.current;
      if (el) {
        el.style.opacity = isVisible ? '1' : '0';
        const scale = isHovered ? 1.45 : 1;
        el.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0) scale(${scale})`;
      }

      rafId = requestAnimationFrame(update);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        currentX = mouseX;
        currentY = mouseY;
        isVisible = true;
      }
      const target = e.target as HTMLElement | null;
      isHovered = Boolean(
        target &&
          (target.tagName === 'A' ||
            target.tagName === 'BUTTON' ||
            target.closest('button') ||
            target.closest('a') ||
            target.dataset.cursor === 'hover')
      );
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 w-8 h-8 pointer-events-none z-50 rounded-full border border-indigo-400/40 bg-indigo-500/10 transition-[border-color,background-color] duration-150 will-change-transform opacity-0"
    />
  );
};
