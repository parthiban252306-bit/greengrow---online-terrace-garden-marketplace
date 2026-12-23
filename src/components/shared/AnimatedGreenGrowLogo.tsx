import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import brandMark from '../../assets/greengrow-logo-icon.svg';

export type LogoMotionMode = 'sprout' | 'breeze' | 'pulse';

interface AnimatedGreenGrowLogoProps {
  variant?: 'dark' | 'light';
  mode?: LogoMotionMode;
  showHalo?: boolean;
  className?: string;
}

const modeMotion: Record<LogoMotionMode, { animate: Record<string, number[]>; duration: number }> = {
  sprout: { animate: { opacity: [0.72, 1], scale: [0.88, 1], rotate: [-5, 0], y: [5, 0] }, duration: 0.8 },
  breeze: { animate: { y: [0, -5, 0], rotate: [0, -6, 0, 6, 0], scale: [1, 1.08, 1] }, duration: 4.4 },
  pulse: { animate: { scale: [1, 1.12, 1] }, duration: 3.8 },
};

export const AnimatedGreenGrowLogo: React.FC<AnimatedGreenGrowLogoProps> = ({
  variant = 'dark',
  mode = 'breeze',
  showHalo = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const selectedMotion = modeMotion[mode];

  return (
    <motion.span
      className={`relative inline-flex ${className}`}
      initial={prefersReducedMotion ? false : mode === 'sprout' ? { opacity: 0, scale: 0.86, y: 6 } : false}
      animate={prefersReducedMotion ? undefined : selectedMotion.animate}
      transition={{ duration: selectedMotion.duration, ease: 'easeInOut', repeat: mode === 'sprout' ? 0 : Infinity }}
      aria-hidden="true"
    >
      {showHalo && !prefersReducedMotion && (
        <motion.span
          className="absolute -inset-3 z-0 rounded-full bg-emerald-400/30 blur-md"
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 3.5, ease: 'easeInOut', repeat: Infinity }}
        />
      )}
      <motion.img
        src={brandMark}
        alt=""
        draggable={false}
        className={`relative z-10 h-full w-full rounded-xl object-contain ${variant === 'light' ? 'ring-1 ring-emerald-900/10' : ''}`}
        whileHover={prefersReducedMotion ? undefined : { rotate: 4, scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
      />
    </motion.span>
  );
};
