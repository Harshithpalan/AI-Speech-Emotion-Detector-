import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const GlassCard = ({ children, className, tilt = false }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), { damping: 20, stiffness: 100 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), { damping: 20, stiffness: 100 });

  function handleMouse(event) {
    if (!tilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    if (!tilt) return;
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={tilt ? { rotateX, rotateY, perspective: 1500 } : {}}
      className={cn("glass-card relative group/tilt h-full", className)}
    >
      <div className="h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;
