import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { HandDrawnIcon, IconType } from './HandDrawnIcon';

const values: { name: IconType, label: string, color: string }[] = [
  { name: 'leaf', label: 'Sostenibilidad', color: '#667d13' },
  { name: 'heart', label: 'Inclusión', color: '#da6b64' },
  { name: 'bulb', label: 'Creatividad', color: '#ffa602' },
  { name: 'house', label: 'Comunidad', color: '#704e34' },
];

const ValueCard = ({ name, label, color, delay }: { name: IconType, label: string, color: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, type: "spring", stiffness: 100 }}
    className="flex flex-col items-center group cursor-pointer"
  >
    <div className="relative w-48 h-48 mb-8 flex items-center justify-center bg-white rounded-full shadow-lg group-hover:shadow-2xl transition-all border-4 border-transparent group-hover:border-[#ffa602]/10 overflow-hidden">
      {/* Dynamic background glow */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
        style={{ backgroundColor: color }}
      />
      
      <HandDrawnIcon 
        name={name} 
        size={100} 
        color={color}
        className="z-10"
        delay={delay + 0.5}
      />
      
      {/* Hand-drawn circle effect */}
      <svg className="absolute inset-0 w-full h-full transform -rotate-90 scale-110">
        <motion.circle
          cx="96"
          cy="96"
          r="85"
          stroke={color}
          strokeWidth="3"
          fill="transparent"
          strokeDasharray="10,10"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay }}
        />
      </svg>
    </div>
    
    <div className="text-center">
      <motion.h4 
        whileHover={{ scale: 1.1 }}
        className="text-2xl font-bold uppercase tracking-[0.2em] mb-2 transition-colors"
        style={{ color: '#704e34' }}
      >
        {label}
      </motion.h4>
      <div className="w-12 h-[2px] mx-auto rounded-full" style={{ backgroundColor: color }} />
    </div>
  </motion.div>
);

export function Philosophy() {
  return (
    <SectionWrapper id="raiz" className="relative py-32 px-6 overflow-hidden bg-[#fdfaf3]">
      {/* Texture Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grayscale">
        <img 
          src="https://images.unsplash.com/photo-1577952634265-f12b1e976ecf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwcGFwZXIlMjB0ZXh0dXJlJTIwYmVpZ2UlMjByZWN5Y2xlZCUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcwMTU0MDM3fDA"
          className="w-full h-full object-cover"
          alt="texture"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-32"
        >
          <motion.span 
            className="text-sm font-bold uppercase tracking-[0.5em] text-[#da6b64] mb-4 block"
          >
            Nuestros Pilares
          </motion.span>
          <h2 className="text-7xl md:text-[10rem] mb-6 font-creative text-[#667d13] italic leading-none">Nuestra Raíz</h2>
          <div className="w-32 h-1 bg-[#ffa602] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8">
          {values.map((val, i) => (
            <ValueCard key={val.label} {...val} delay={i * 0.2} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-40 p-16 bg-white/40 backdrop-blur-sm rounded-[5rem] max-w-5xl mx-auto border border-white shadow-2xl relative group"
        >
          <motion.div 
            className="absolute inset-0 bg-[#667d13]/5 rounded-[5rem] opacity-0 group-hover:opacity-100 transition-opacity"
          />
          
          <p className="text-3xl md:text-5xl italic text-[#704e34] leading-[1.4] font-creative relative z-10">
            "En Flor de Penca, cultivamos sonidos que trascienden fronteras. Somos una comunidad vibrante donde cada nota cuenta una historia de resiliencia y conexión con la tierra."
          </p>
          
          <div className="absolute -top-8 -left-8 text-8xl text-[#da6b64] opacity-20 font-serif">“</div>
          <div className="absolute -bottom-8 -right-8 text-8xl text-[#da6b64] opacity-20 font-serif">”</div>
          
          <div className="mt-12 flex items-center justify-center gap-4 opacity-40">
            <div className="w-12 h-[1px] bg-[#704e34]" />
            <span className="text-xs font-bold uppercase tracking-[0.4em]">Ecosistema Creativo</span>
            <div className="w-12 h-[1px] bg-[#704e34]" />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
