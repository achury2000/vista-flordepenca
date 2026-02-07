import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface BranchProps {
  d: string;
  startScroll: number; // 0 to 1
  endScroll: number;   // 0 to 1
  color?: string;
  strokeWidth?: number;
}

const Branch = ({ d, startScroll, endScroll, color = "#667d13", strokeWidth = 3 }: BranchProps) => {
  const { scrollYProgress } = useScroll();
  
  // Direct mapping without heavy springs for instant response
  // We advance the growth by making the mapping more aggressive
  // startScroll - 0.05 makes it start growing BEFORE the user reaches the section
  const pathLength = useTransform(
    scrollYProgress, 
    [Math.max(0, startScroll - 0.05), endScroll], 
    [0, 1]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, startScroll - 0.1), Math.max(0, startScroll - 0.05), endScroll + 0.1, endScroll + 0.15],
    [0, 1, 1, 0]
  );

  return (
    <motion.path
      d={d}
      fill="transparent"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pathLength, opacity }}
      filter="url(#organic-filter)"
      transition={{ type: "tween", ease: "linear" }}
    />
  );
};

const Leaf = ({ cx, cy, growAt, side = "left" }: { cx: number, cy: number, growAt: number, side?: "left" | "right" }) => {
  const { scrollYProgress } = useScroll();
  // Leaves sprout slightly after the vine reaches them, but instantly
  const scale = useTransform(
    scrollYProgress, 
    [growAt - 0.01, growAt + 0.01], 
    [0, 1]
  );

  const leafPath = side === "left" 
    ? `M ${cx} ${cy} c -12 -6 -18 -24 -6 -30 c 12 6 18 24 6 30`
    : `M ${cx} ${cy} c 12 -6 18 -24 6 -30 c -12 6 -18 24 -6 30`;

  return (
    <motion.path
      d={leafPath}
      fill="#95a656"
      style={{ scale, originX: `${cx}px`, originY: `${cy}px` }}
      className="opacity-40"
    />
  );
};

export function RootNetwork() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <svg 
        className="w-full h-full" 
        viewBox="0 0 1000 8000" 
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="organic-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
          </filter>
        </defs>

        {/* --- SECTION: HERO (Immediate start) --- */}
        <Branch 
          d="M 50 0 Q 200 300 30 600 T 120 1000"
          startScroll={0}
          endScroll={0.15}
          strokeWidth={4}
        />
        <Leaf cx={120} cy={400} growAt={0.05} side="right" />
        
        {/* --- SECTION: HISTORY --- */}
        <Branch 
          d="M 950 800 Q 800 1200 980 1600 T 900 2400"
          startScroll={0.1}
          endScroll={0.28}
          color="#95a656"
          strokeWidth={3}
        />
        <Leaf cx={920} cy={1400} growAt={0.15} side="left" />

        {/* --- SECTION: SERVICES --- */}
        <Branch 
          d="M 100 2500 Q 500 2800 100 3200 T 400 4000"
          startScroll={0.25}
          endScroll={0.45}
          color="#667d13"
          strokeWidth={4}
        />
        <Leaf cx={350} cy={3100} growAt={0.3} side="right" />

        {/* --- SECTION: PHILOSOPHY/STATS --- */}
        <Branch 
          d="M 900 4200 Q 500 4500 800 4800 T 1000 5200"
          startScroll={0.42}
          endScroll={0.62}
          color="#ffa602"
          strokeWidth={2}
        />

        {/* --- SECTION: TEAM --- */}
        <Branch 
          d="M 0 5500 Q 500 5800 1000 5600 T 500 6200"
          startScroll={0.58}
          endScroll={0.78}
          color="#da6b64"
          strokeWidth={3.5}
        />
        <Leaf cx={600} cy={5900} growAt={0.65} side="right" />

        {/* --- SECTION: VISION/AUDIENCE --- */}
        <Branch 
          d="M 100 6500 Q 800 6800 300 7200"
          startScroll={0.75}
          endScroll={0.92}
          color="#667d13"
          strokeWidth={3}
        />

        {/* --- SECTION: FOOTER --- */}
        <Branch 
          d="M 500 7500 Q 200 7800 500 8000 T 900 7900"
          startScroll={0.9}
          endScroll={1}
          color="#da6b64"
          strokeWidth={5}
        />

        {/* Fast central accents */}
        <Branch d="M 400 1500 l 200 100" startScroll={0.15} endScroll={0.25} strokeWidth={1.5} color="#95a656" />
        <Branch d="M 600 3500 l -200 150" startScroll={0.35} endScroll={0.45} strokeWidth={1.5} color="#667d13" />

      </svg>
    </div>
  );
}
