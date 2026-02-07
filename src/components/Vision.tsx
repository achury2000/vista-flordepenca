import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { HandDrawnIcon } from './HandDrawnIcon';

export function Vision() {
  return (
    <SectionWrapper id="vision" className="py-32 px-6 relative overflow-hidden bg-[#704e34] text-white">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://images.unsplash.com/photo-1657106169291-e62c506cc971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyZWVuJTIwbmF0dXJlJTIwcGF0dGVybiUyMGJva2VoJTIwbGVhdmVzJTIwc3VuJTIwZmxhcmV8ZW58MXx8fHwxNzcwMTU0OTc1fDA')] bg-cover bg-center" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-full border-[20px] border-[#ffa602]/20 p-12 flex items-center justify-center relative overflow-hidden group">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-dashed border-white/10 rounded-full"
              />
              <div className="text-center flex flex-col items-center">
                <HandDrawnIcon name="bulb" size={150} color="#ffa602" className="mb-8" />
                <h2 className="text-6xl md:text-8xl font-creative italic">Nuestra Visión</h2>
              </div>
            </div>
          </motion.div>

          <div className="space-y-16">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex gap-8 items-start"
            >
              <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <HandDrawnIcon name="heart" size={40} color="#ffa602" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4 uppercase tracking-tighter">Ser el Faro del Sur</h3>
                <p className="text-xl opacity-80 leading-relaxed font-light">
                  Visualizamos a Flor de Penca como el epicentro de la creación sonora y visual en el suroccidente colombiano, 
                  siendo referentes de calidad técnica y conciencia comunitaria.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex gap-8 items-start"
            >
              <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                <HandDrawnIcon name="plane" size={40} color="#ffa602" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4 uppercase tracking-tighter">Exportar Identidad</h3>
                <p className="text-xl opacity-80 leading-relaxed font-light">
                  Nuestra meta es que los sonidos de nuestra región lleguen a rincones globales, 
                  manteniendo siempre la raíz intacta y la excelencia como norte.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
