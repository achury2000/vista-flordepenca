import React from 'react';
import { motion } from 'motion/react';

interface CustomButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export function CustomButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = "", 
  icon,
  fullWidth = false
}: CustomButtonProps) {
  
  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple-effect");
    
    button.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    
    if (onClick) onClick(e);
  };

  const variants = {
    primary: "bg-[#ffa602] text-[#704e34] shadow-[#ffa602]/20",
    secondary: "bg-[#667d13] text-white shadow-[#667d13]/20",
    outline: "border-2 border-[#704e34]/30 text-[#704e34] hover:bg-[#704e34] hover:text-white",
    ghost: "bg-transparent text-[#704e34] hover:bg-[#704e34]/5",
  };

  return (
    <>
      <style>
        {`
          .ripple-effect {
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
          }
          @keyframes ripple-animation {
            to { transform: scale(4); opacity: 0; }
          }
        `}
      </style>
      <motion.button
        whileHover={{ 
          scale: 1.02, 
          y: -2,
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
        }}
        whileTap={{ scale: 0.98 }}
        onClick={handleRipple}
        className={`
          relative overflow-hidden px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs
          transition-all duration-300 flex items-center justify-center gap-3
          ${variants[variant]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
      >
        <span className="relative z-10">{children}</span>
        {icon && <span className="relative z-10">{icon}</span>}
      </motion.button>
    </>
  );
}
