import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CustomButton } from './CustomButton';
import { MousePointer2, Music, Sparkles, Calendar } from 'lucide-react';
import logoImg from 'figma:asset/96a03efd22c8cf0a560a988a4c69cfc5d28f9297.png';

const Particle = ({ i }: { i: number }) => (
  <motion.div
    initial={{ 
      x: Math.random() * 100 + "%", 
      y: Math.random() * 100 + "%", 
      opacity: 0,
      scale: 0.5
    }}
    animate={{ 
      y: [null, "-20%", "120%"],
      opacity: [0, 1, 0],
      rotate: [0, 360],
      scale: [0.5, 1, 0.5]
    }}
    transition={{ 
      duration: 10 + Math.random() * 20, 
      repeat: Infinity, 
      delay: i * 0.5,
      ease: "linear"
    }}
    className="absolute w-2 h-2 text-[#ffa602]/30 pointer-events-none"
  >
    {i % 3 === 0 ? <Music size={12} /> : i % 3 === 1 ? <Sparkles size={12} /> : "♪"}
  </motion.div>
);

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const videoScale = useTransform(scrollY, [0, 1000], [1, 1.2]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" style={{ width: '100%', maxWidth: '100vw' }} className="relative h-screen flex items-center justify-center overflow-hidden bg-[#704e34]">
      {/* Background Video Container */}
      <motion.div 
        style={{ scale: videoScale }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover grayscale-[0.3] brightness-[0.6]"
          poster="https://images.unsplash.com/photo-1635991062422-b3e2f8c36dce?auto=format&fit=crop&q=80"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-mountains-and-a-river-in-a-valley-4444-large.mp4" 
            type="video/mp4" 
          />
          {/* Fallback image if video fails or is loading */}
          <img 
            src="https://images.unsplash.com/photo-1635991062422-b3e2f8c36dce?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover" 
            alt="Earthy background" 
          />
        </video>
        
        {/* Dynamic Overlays for "Earth/Folklore" feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#704e34]/80 via-transparent to-[#c2b8a3]" />
        <div className="absolute inset-0 bg-[#704e34]/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
      </motion.div>

      {/* Texture Overlay (Grain/Paper) */}
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none mix-blend-overlay grayscale z-10">
        <img 
          src="https://images.unsplash.com/photo-1577952634265-f12b1e976ecf?auto=format&fit=crop&q=80" 
          className="w-full h-full object-cover" 
          alt="texture" 
        />
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => <Particle key={i} i={i} />)}

      {/* Background Shapes */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-[#ffa602]/10 rounded-full blur-[120px] z-10" 
      />
      <motion.div 
        style={{ y: useTransform(scrollY, [0, 500], [0, -150]) }}
        className="absolute bottom-20 left-[5%] w-[400px] h-[400px] bg-[#667d13]/10 rounded-full blur-[100px] z-10" 
      />

      <div className="relative z-20 text-center max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8 shadow-sm"
          >
            <Sparkles size={14} className="text-[#ffa602]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Cosecha Creativa 2026</span>
          </motion.div>

          {/* Official Logo Display */}
          <motion.img
            src={logoImg}
            alt="Flor de Penca"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-48 h-48 md:w-64 md:h-64 object-contain mb-8 drop-shadow-2xl"
          />

          <p className="text-xl md:text-2xl text-white/90 italic font-creative max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-md">
            Un ecosistema donde la música, la cultura y la comunidad echan raíces profundas para florecer juntos.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <CustomButton 
              onClick={() => scrollToSection('reservas')}
              className="h-24 px-16 text-xs tracking-[0.3em] shadow-2xl hover:scale-105 active:scale-95 transition-all bg-[#ffa602] hover:bg-[#ffbf47] text-[#704e34] border-none"
              icon={<Calendar size={18} />}
            >
              RESERVAR AHORA
            </CustomButton>
            <CustomButton 
              onClick={() => scrollToSection('servicios')}
              variant="outline" 
              className="h-24 px-16 text-xs tracking-[0.3em] border-2 border-white/30 text-white hover:bg-white/10 transition-all"
              icon={<MousePointer2 size={18} />}
            >
              EXPLORAR RAÍCES
            </CustomButton>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/40 z-20"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest">Desliza para sentir</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}
