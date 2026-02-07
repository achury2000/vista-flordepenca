import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { Drum, Guitar, Music, Star, Quote } from 'lucide-react';

// Team Photos
import imgEnrique from "figma:asset/c7f1794ddfaf04a85f6397b4a8aef0a49d910099.png";
import imgMiguel from "figma:asset/a46e62518218297502e93f948e5d31a0986c52ac.png";

const team = [
  {
    name: "Enrique Bermúdez",
    role: "Percusionista",
    desc: "Músico percusionista, apasionado por la gestión, la escritura, lectura, la pedagogía y la creación. Ha hecho parte de diferentes procesos creativos y grupos musicales del valle de Aburrá. Siendo también cercano a procesos de teatro y del baile del tango. Estudió en el tecnológico de artes Débora Arango y ha hecho cursos básicos de sonidista y manager en la industria musical. Su motivación es poder servir a los artistas de la industria, y articular desde la gestión y habilidades lo necesario para que los creadores puedan desarrollar sus ideas y que tengan visibilidad y rentabilidad.",
    image: imgEnrique,
    icon: <Drum size={24} className="text-[#667d13]" />,
    color: "#667d13"
  },
  {
    name: "Miguel Ángel Muñoz",
    role: "Multi-instrumentista",
    desc: "Músico multi-instrumentista enfocado en la producción y postproducción musical, con experiencia en componer y arreglar obras musicales, experiencia en sonido en vivo y en estudio, y en interpretar diferentes instrumentos. Apasionado por transmitir a través del arte, por sensibilizar a la humanidad y crear una comunidad diversa, amigable y sostenible. Su motivación es la de generar entornos artísticos productivos, empoderados, conscientes, resilientes y prósperos.",
    image: imgMiguel,
    icon: <Guitar size={24} className="text-[#ffa602]" />,
    color: "#ffa602"
  }
];

export function Team() {
  return (
    <SectionWrapper id="equipo" className="py-32 bg-transparent relative overflow-hidden">
      {/* GIF de Logo como elemento decorativo flotante en el fondo */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 opacity-30 pointer-events-none select-none z-0">
      </div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 opacity-20 pointer-events-none select-none z-0">
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 w-full">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-sm font-bold uppercase tracking-[0.5em] text-[#da6b64] mb-4 block"
            >
              Corazón Humano
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl text-[#704e34] font-creative italic leading-tight"
            >
              Nuestro Equipo
            </motion.h2>
          </div>
          <div className="bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-[#704e34]/10 max-w-sm italic text-[#704e34]/70">
            "Detrás de cada producción hay una conexión humana que da sentido a la música."
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 relative w-full">
          {/* GIF decorativo central entre los dos miembros (eliminado para evitar errores) */}

          {team.map((person, i) => (
            <div key={person.name} className="group relative h-[700px] w-full [perspective:2000px]">
              <div 
                className="relative w-full h-full duration-700 transition-all [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
              >
                {/* LADO FRONTAL (Imagen) */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden]">
                  <div className="relative w-full h-full overflow-hidden rounded-[3rem] shadow-2xl border-4 border-white/20">
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full object-cover grayscale-[0.2]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-xl flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#fdfaf3]">
                        {person.icon}
                      </div>
                      {/* GIF decorativo trasero eliminado para evitar errores */}
                    </div>
                    
                    <div className="absolute bottom-8 right-8 bg-[#ffa602] text-white p-4 rounded-full shadow-lg flex items-center gap-2">
                      <span className="text-[10px] font-bold tracking-tighter">VOLTEAR</span>
                      <Music size={20} className="animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* LADO TRASERO (Descripción) */}
                <div 
                  className="absolute inset-0 w-full h-full rounded-[3rem] bg-[#fdfaf3] border-4 border-[#704e34]/20 [backface-visibility:hidden] [transform:rotateY(180deg)] p-10 flex flex-col justify-center overflow-hidden shadow-2xl"
                >
                  {/* GIF decorativo trasero eliminado para evitar errores de variable no definida */}
                  
                  <div className="absolute -top-10 -right-10 w-40 h-40 opacity-5">
                    <Quote size={160} className="text-[#704e34]" />
                  </div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white shadow-sm border border-[#704e34]/5">
                        {person.icon}
                      </div>
                      <div>
                        <h4 className="text-3xl font-bold text-[#704e34]">{person.name}</h4>
                        <p className="text-xs uppercase tracking-widest text-[#667d13] font-bold">{person.role}</p>
                      </div>
                    </div>
                    
                    <div className="max-h-[420px] overflow-y-auto pr-4 custom-scrollbar">
                      <p className="text-[#704e34] leading-relaxed italic text-lg text-justify">
                        {person.desc}
                      </p>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-8 right-10 opacity-10 rotate-[-5deg]">
                    <span className="text-4xl font-creative italic text-[#704e34]">Flor de Penca</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
