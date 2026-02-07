import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { toast } from 'sonner@2.0.3';

export function History() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [-5, 0]);

  const handleReadMore = () => {
    toast.info("Estamos digitalizando el archivo completo de nuestra historia. ¡Vuelve pronto!", {
      description: "Próximamente disponible en formato interactivo.",
      duration: 5000,
    });
  };

  return (
    <SectionWrapper id="historia" className="py-32 px-6 relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 opacity-5 pointer-events-none grayscale">
        <img 
          src="https://images.unsplash.com/photo-1577952634265-f12b1e976ecf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwcGFwZXIlMjB0ZXh0dXJlJTIwYmVpZ2UlMjByZWN5Y2xlZCUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcwMTU0MDM3fDA"
          className="w-full h-full object-cover"
          alt="texture"
        />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          style={{ scale, rotate }}
          className="relative group"
        >
          <div className="absolute -inset-4 border-2 border-[#667d13]/20 rounded-[4rem] group-hover:border-[#ffa602]/40 transition-colors duration-500" />
          <div className="relative aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl transform group-hover:-translate-y-4 group-hover:rotate-2 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1764669930307-4ba89f8469af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZyUyMGVxdWlwbWVudCUyMGFydGlzdGljJTIwbW9vZHxlbnwxfHx8fDE3NzAxNTQwMzd8MA" 
              alt="Estudio Flor de Penca" 
              className="w-full h-full object-cover sepia-[0.3] group-hover:sepia-0 transition-all duration-1000"
            />
          </div>
          {/* Parallax element */}
          <motion.div 
            initial={{ x: 50, y: 50 }}
            whileInView={{ x: -20, y: -20 }}
            className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#667d13] rounded-full flex items-center justify-center text-white text-4xl shadow-2xl p-8 text-center leading-tight font-signature"
          >
            Desde 2011
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-8xl text-[#667d13] mb-8 font-creative italic">Nuestra Historia</h2>
          <div className="space-y-6 text-xl leading-relaxed opacity-90 border-l-4 border-[#ffa602] pl-8">
            <p>
              Flor de Penca nació como un refugio para músicos independientes en busca de una voz propia. 
              Lo que comenzó como una pequeña sala de ensayo, floreció hasta convertirse en un 
              ecosistema creativo integral.
            </p>
            <p>
              Inspirados en la resiliencia de la penca, hemos construido un espacio donde la técnica 
              se encuentra con el alma, y la comunidad es la raíz que sostiene cada proyecto.
            </p>
          </div>
          <motion.button 
            onClick={handleReadMore}
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 flex items-center gap-4 text-[#da6b64] font-bold text-xl uppercase tracking-widest group"
          >
            <span>Leer relato completo</span>
            <div className="w-12 h-1 bg-[#da6b64] group-hover:w-20 transition-all" />
          </motion.button>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
