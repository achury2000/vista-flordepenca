import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { Target, Users2, Rocket, Globe } from 'lucide-react';

const targets = [
  { icon: Target, title: "Artistas Emergentes", desc: "Músicos y creadores en busca de su primer master profesional." },
  { icon: Globe, title: "Marcas con Propósito", desc: "Empresas que buscan contenido audiovisual con alma y narrativa social." },
  { icon: Rocket, title: "Productores Indies", desc: "Aliados que necesitan infraestructura de alto nivel para sus proyectos." },
  { icon: Users2, title: "Comunidad Creativa", desc: "Cualquier persona apasionada por el arte, la música y el buen café." }
];

export function Audience() {
  return (
    <SectionWrapper id="publico" className="py-32 px-6 bg-[#fdfaf3]/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-9xl text-[#da6b64] font-creative italic">Para quiénes florecemos</h2>
            <p className="text-xl opacity-70 mt-8 font-bold uppercase tracking-wider">Nuestro público objetivo</p>
          </div>
          <div className="h-[2px] bg-[#667d13] flex-1 hidden md:block" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {targets.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center mb-8 group-hover:bg-[#667d13] group-hover:text-white transition-all duration-500">
                <t.icon size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#704e34]">{t.title}</h3>
              <p className="opacity-70 leading-relaxed font-bold uppercase text-xs tracking-widest">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
