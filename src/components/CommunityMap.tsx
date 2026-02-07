import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { MapPin, Navigation, ExternalLink, Info } from 'lucide-react';
import { HandDrawnIcon } from './HandDrawnIcon';

export function CommunityMap() {
  // Dirección corregida
  const address = "Cra. 52A #78-50, Santa Maria, Itagüí, Antioquia";
  const googleMapsUrl = "https://www.google.com/maps/place/Cra.+52A+%2378-50,+Santa+Maria,+Itag%C3%BCi,+Antioquia/@6.1837856,-75.6285493,17z/data=!3m1!4b1!4m6!3m5!1s0x8e46826a89c56927:0xf8a57cc6768d2842!8m2!3d6.1837856!4d-75.6259744!16s%2Fg%2F11cs0f1rt8?entry=ttu";
  
  // URL de Embed corregida para la nueva ubicación (Cra. 52A #78-50)
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5204128542157!2d-75.62854932401666!3d6.183863493803612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e46826a89c56927%3A0xf8a57cc6768d2842!2sCra.%2052a%20%2378-50%2C%20Itag%C3%BC%C3%AD%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1774316000000!5m2!1ses!2sco";

  return (
    <SectionWrapper id="comunidad" className="py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-xs font-bold uppercase tracking-[0.5em] text-[#ffa602] mb-6 block"
            >
              Ubicación Actualizada
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-9xl text-[#704e34] font-creative italic leading-tight"
            >
              Mapa de Comunidad
            </motion.h2>
          </div>
          <div className="flex flex-col gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-4 bg-white p-6 rounded-3xl border-2 border-[#704e34]/10 shadow-xl"
            >
              <MapPin className="text-[#667d13]" />
              <div className="text-sm font-bold text-[#704e34]">
                {address}
              </div>
            </motion.div>
            <a 
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 bg-[#704e34] text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-[#ffa602] hover:text-[#704e34] transition-all shadow-lg active:scale-95"
            >
              <ExternalLink size={14} /> ABRIR EN GOOGLE MAPS
            </a>
          </div>
        </div>

        <div className="relative aspect-[21/9] rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white group">
          {/* Real Google Maps Embed with New Location */}
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale contrast-125 brightness-110 group-hover:grayscale-0 transition-all duration-1000"
          ></iframe>
          
          <div className="absolute inset-0 bg-[#704e34]/5 pointer-events-none group-hover:opacity-0 transition-opacity duration-1000" />
          
          <div className="absolute top-8 left-8 pointer-events-none z-10 hidden md:block">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-[#704e34]/10 max-w-xs">
              <div className="flex items-center gap-3 mb-3 text-[#667d13]">
                <Info size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Nuestra Sede</span>
              </div>
              <h4 className="text-lg font-bold text-[#704e34] mb-2 leading-tight">Flor de Penca • Santa María</h4>
              <p className="text-xs text-[#704e34]/60 italic leading-relaxed">
                ¡Te esperamos en nuestra nueva ubicación! Un espacio para la música, el café y la comunidad en Itagüí.
              </p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-12 left-12 p-4 bg-white rounded-full shadow-2xl border-2 border-[#ffa602] pointer-events-none z-10"
          >
            <HandDrawnIcon name="mapPin" size={32} color="#ffa602" />
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
          <p className="text-sm italic text-[#704e34] font-bold">
            Ubicados en el sector Santa María, un punto de encuentro para el arte.
          </p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#667d13] rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#704e34]">Nueva Ubicación</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#ffa602] rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#704e34]">Itagüí, Antioquia</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
