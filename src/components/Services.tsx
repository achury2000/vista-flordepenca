import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { HandDrawnIcon } from './HandDrawnIcon';
import { CustomButton } from './CustomButton';
import { Music, Mic2, Users, Coffee, Sparkles, Radio } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const services = [
  {
    icon: <Mic2 size={32} />,
    title: "Grabación & Mezcla",
    desc: "Captura la esencia de tu sonido con equipos de alta fidelidad y un entorno acústico diseñado para la excelencia.",
    color: "#667d13"
  },
  {
    icon: <Music size={32} />,
    title: "Producción Musical",
    desc: "Acompañamiento creativo desde la idea inicial hasta el master final, explorando nuevas texturas y ritmos.",
    color: "#ffa602"
  },
  {
    icon: <Users size={32} />,
    title: "Gestión Cultural",
    desc: "Conectamos tu talento con festivales, circuitos culturales y oportunidades de visibilidad nacional e internacional.",
    color: "#da6b64"
  },
  {
    icon: <Coffee size={32} />,
    title: "Penca Café",
    desc: "Un espacio para la tertulia y el encuentro creativo, acompañado de café artesanal de la más alta calidad.",
    color: "#704e34"
  },
  {
    icon: <Radio size={32} />,
    title: "Post-Producción",
    desc: "Diseño sonoro, limpieza de audio y masterización profesional para plataformas digitales y medios físicos.",
    color: "#667d13"
  },
  {
    icon: <Sparkles size={32} />,
    title: "Formación",
    desc: "Talleres de técnica vocal, percusión y gestión para artistas que buscan profesionalizar su carrera.",
    color: "#ffa602"
  }
];

export function Services() {
  const handleDetails = (title: string) => {
    toast.success(`Detalles de ${title}`, {
      description: "Nuestra guía de servicios detallada se está actualizando. Escríbenos por WhatsApp para una asesoría personalizada.",
      duration: 6000,
    });
  };

  return (
    <SectionWrapper id="servicios" className="py-40 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            className="mb-8"
          >
            <HandDrawnIcon name="music" size={80} color="#667d13" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-9xl text-[#704e34] font-creative italic leading-none mb-6"
          >
            Nuestros Servicios
          </motion.h2>
          <p className="text-xl md:text-2xl text-[#704e34]/60 italic font-creative max-w-2xl">
            Ofrecemos herramientas integrales para que el talento florezca sin límites.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/60 backdrop-blur-sm p-12 rounded-[3.5rem] border border-white/80 shadow-lg hover:shadow-2xl transition-all duration-500 group flex flex-col h-full"
            >
              <div 
                className="w-20 h-20 rounded-2xl mb-8 flex items-center justify-center text-white transition-transform group-hover:rotate-6 shadow-lg"
                style={{ backgroundColor: service.color }}
              >
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-[#704e34] mb-4">{service.title}</h3>
              <p className="text-[#704e34]/70 leading-relaxed italic mb-10 flex-grow">
                {service.desc}
              </p>

              <CustomButton 
                onClick={() => handleDetails(service.title)}
                variant="ghost" 
                className="!px-0 justify-start hover:!bg-transparent group-hover:text-[#667d13]"
              >
                Ver más detalles
              </CustomButton>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
