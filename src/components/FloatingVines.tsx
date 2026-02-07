import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function FloatingVines() {
  const { scrollYProgress } = useScroll();
  
  // Create multiple vines with different paths
  const vineCount = 4;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      <svg className="w-full h-full" viewBox="0 0 100 1000" preserveAspectRatio="none">
        {[...Array(vineCount)].map((_, i) => (
          <Vine key={i} index={i} progress={scrollYProgress} />
        ))}
      </svg>
    </div>
  );
}

function Vine({ index, progress }: { index: number, progress: any }) {
  // Path length grows with scroll
  const pathLength = useTransform(progress, [0, 1], [0, 1]);
  
  // Different paths for each vine
  const xStart = 10 + index * 25;
  const path = `M ${xStart},0 
                Q ${xStart + 10},100 ${xStart - 5},200 
                T ${xStart},400 
                Q ${xStart - 10},500 ${xStart + 5},600 
                T ${xStart},800 
                Q ${xStart + 15},900 ${xStart},1000`;

  const colors = ["#667d13", "#ffa602", "#da6b64", "#704e34"];
  const color = colors[index % colors.length];

  return (
    <motion.path
      d={path}
      fill="none"
      stroke={color}
      strokeWidth="0.5"
      strokeLinecap="round"
      style={{ pathLength }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    />
  );
}
