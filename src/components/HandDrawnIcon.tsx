import React from 'react';
import { motion } from 'motion/react';

const paths = {
  heart: "M 25 35 C 25 20, 45 20, 45 35 C 45 55, 25 75, 25 75 C 25 75, 5 55, 5 35 C 5 20, 25 20, 25 35",
  music: "M 15 60 L 15 15 L 45 10 L 45 55 M 15 25 L 45 20 M 5 60 A 8 8 0 1 0 15 60 A 8 8 0 1 0 5 60 M 35 55 A 8 8 0 1 0 45 55 A 8 8 0 1 0 35 55",
  bulb: "M 25 10 C 12 10, 8 22, 8 32 C 8 45, 15 50, 15 60 L 35 60 C 35 50, 42 45, 42 32 C 42 22, 38 10, 25 10 M 18 65 L 32 65 M 18 70 L 32 70 M 25 75 L 25 75",
  lightbulb: "M 25 10 C 12 10, 8 22, 8 32 C 8 45, 15 50, 15 60 L 35 60 C 35 50, 42 45, 42 32 C 42 22, 38 10, 25 10 M 18 65 L 32 65 M 18 70 L 32 70 M 25 75 L 25 75",
  leaf: "M 25 75 C 25 75, 45 60, 45 35 C 45 15, 25 10, 25 10 C 25 10, 5 15, 5 35 C 5 60, 25 75, 25 75 M 25 10 L 25 75 M 25 40 L 40 25 M 25 55 L 10 40",
  house: "M 5 40 L 25 15 L 45 40 L 45 75 L 30 75 L 30 55 L 20 55 L 20 75 L 5 75 Z M 5 40 L 45 40",
  plane: "M 5 45 L 45 20 L 25 55 L 20 45 L 5 45 M 20 45 L 45 20",
  phone: "M 15 15 L 35 15 L 35 65 L 15 65 Z M 22 60 L 28 60",
  envelope: "M 8 20 L 42 20 L 42 60 L 8 60 Z M 8 20 L 25 45 L 42 20",
  mail: "M 8 20 L 42 20 L 42 60 L 8 60 Z M 8 20 L 25 45 L 42 20",
  coffee: "M 12 15 L 38 15 C 45 15, 45 45, 38 45 L 12 45 M 38 20 C 48 20, 48 40, 38 40 M 15 45 L 15 55 L 35 55 L 35 45 M 12 65 L 38 65",
  instagram: "M 10 10 L 40 10 L 40 40 L 10 40 Z M 25 15 A 10 10 0 1 0 25 35 A 10 10 0 1 0 25 15 M 35 15 L 35 15",
  users: "M 15 25 A 5 5 0 1 0 15 15 A 5 5 0 1 0 15 25 M 35 25 A 5 5 0 1 0 35 15 A 5 5 0 1 0 35 25 M 5 45 C 5 35, 25 35, 25 45 M 25 45 C 25 35, 45 35, 45 45",
  mapPin: "M 25 5 C 15 5, 8 12, 8 22 C 8 35, 25 55, 25 55 C 25 55, 42 35, 42 22 C 42 12, 35 5, 25 5 M 25 18 A 4 4 0 1 0 25 26 A 4 4 0 1 0 25 18",
};

export type IconType = keyof typeof paths;

interface HandDrawnIconProps {
  name: IconType;
  className?: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  delay?: number;
}

export function HandDrawnIcon({ name, className = "", size = 48, color = "#667d13", strokeWidth = 4, delay = 0 }: HandDrawnIconProps) {
  const path = paths[name];

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 50 85"
      className={`${className} cursor-pointer drop-shadow-sm`}
      whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <defs>
        <filter id="roughness" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
        </filter>
      </defs>
      
      <motion.path
        d={path}
        fill="transparent"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#roughness)"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 1.5, 
          ease: "easeInOut", 
          delay,
          pathLength: { duration: 2, ease: "easeOut" }
        }}
      />
    </motion.svg>
  );
}
