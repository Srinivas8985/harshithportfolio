import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Smooth springs for the outer ring
  const springX = useSpring(cursorX, { stiffness: 300, damping: 30, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    // Only mount logic if pointer is fine (desktop)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const moveMouse = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const isTargetHoverable = e.target.closest('a') !== null || e.target.closest('button') !== null || e.target.closest('.hoverable') !== null;
      setIsHovered(isTargetHoverable);
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  // If on mobile, do not render cursor at all
  if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1
        }}
        transition={{ type: 'tween', duration: 0.15 }}
      />
      <motion.div
        className="cursor-ring"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
          borderColor: isHovered ? 'rgba(6, 182, 212, 0.8)' : 'rgba(255, 255, 255, 0.5)',
        }}
        transition={{ type: 'tween', duration: 0.15 }}
      />
      <style>{`
        .cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 6px; height: 6px;
          background-color: var(--accent-color);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
        }
        .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          width: 32px; height: 32px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transition: border-color 0.2s, background-color 0.2s;
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
