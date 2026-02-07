import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { HandDrawnIcon } from './HandDrawnIcon';

const values = [
  { icon: 'leaf', title: 'Crecimiento', desc: 'Fomentamos el desarrollo orgánico de cada talento.', color: '#667d13' },
  { icon: 'heart', title: 'Pasión', desc: 'Ponemos el alma en cada nota y cada encuentro.', color: '#da6b64' },
  { icon: 'lightbulb', title: 'Creatividad', desc: 'Exploramos nuevas fronteras sonoras y artísticas.', color: '#ffa602' },
  { icon: 'users', title: 'Comunidad', desc: 'Somos raíz y refugio para el arte independiente.', color: '#704e34' }
];

export function Values() {
  return (
    <SectionWrapper id="valores" className="py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl text-[#704e34] font-creative italic"
          >
            Nuestra Raíz
          </motion.h2>
          <p className="text-xl text-[#704e34]/60 italic mt-4">Los pilares que sostienen nuestro ecosistema creativo.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="flex flex-col items-center text-center group"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white shadow-xl flex items-center justify-center mb-8 border-2 border-transparent group-hover:border-current transition-colors"
                style={{ color: v.color }}
              >
                <HandDrawnIcon name={v.icon as any} size={64} color={v.color} />
              </motion.div>
              <h3 className="text-2xl font-bold text-[#704e34] mb-3">{v.title}</h3>
              <p className="text-[#704e34]/70 italic leading-relaxed px-4">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
