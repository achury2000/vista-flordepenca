import React from 'react';
import { motion } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { CustomButton } from './CustomButton';
import { HandDrawnIcon } from './HandDrawnIcon';
import { Send, Phone } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Mensaje enviado", {
      description: "Nos pondremos en contacto contigo pronto a través de tus raíces digitales."
    });
  };

  const contactInfo = [
    { 
      icon: 'mail', 
      label: 'hola@flordepenca.com', 
      color: '#da6b64', 
      bgColor: '#fff1f1',
      href: 'mailto:hola@flordepenca.com' 
    },
    { 
      icon: 'phone', 
      label: '+57 300 000 0000', 
      color: '#667d13', 
      bgColor: '#f4f9e8',
      href: 'https://wa.me/573000000000' 
    },
    { 
      icon: 'mapPin', 
      label: 'Cra. 54 #78-58, Itagüí', 
      color: '#ffa602', 
      bgColor: '#fff9eb',
      href: '#comunidad' 
    },
    { 
      icon: 'instagram', 
      label: '@flordepenca', 
      color: '#704e34', 
      bgColor: '#f8f5f0',
      href: '#' 
    }
  ];

  return (
    <SectionWrapper id="contacto" className="py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-center w-full">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-7xl md:text-9xl text-[#704e34] font-creative italic leading-tight mb-12"
            >
              Conecta con <br/> la Raíz
            </motion.h2>

            <div className="space-y-6">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                  whileHover={{ x: 15 }}
                  className="flex items-center gap-8 group p-6 rounded-[2.5rem] transition-all hover:bg-white/60"
                >
                  <motion.div 
                    className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg border-2 border-white relative overflow-hidden group-hover:shadow-xl transition-shadow"
                    style={{ backgroundColor: info.bgColor }}
                  >
                    {/* Brillo decorativo */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
                    <HandDrawnIcon 
                      name={info.icon as any} 
                      size={44} 
                      color={info.color} 
                      strokeWidth={5}
                    />
                  </motion.div>
                  
                  <div className="flex flex-col">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-[#704e34]/30 mb-1 group-hover:text-[#704e34]/50 transition-colors">
                      {info.icon === 'mail' ? 'Correo' : info.icon === 'phone' ? 'Teléfono' : info.icon === 'mapPin' ? 'Ubicación' : 'Instagram'}
                    </span>
                    <span 
                      className="text-2xl md:text-3xl font-black italic tracking-tighter transition-all group-hover:scale-105 origin-left" 
                      style={{ color: info.color }}
                    >
                      {info.label}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#704e34] p-10 md:p-16 rounded-[5rem] shadow-[0_32px_64px_-12px_rgba(112,78,52,0.3)] relative"
          >
            {/* Adorno orgánico de fondo */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffa602]/10 rounded-full blur-3xl" />
            
            <form onSubmit={handleSubmit} className="relative z-10 space-y-10">
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.3em] text-[#c2b8a3] ml-4">
                      Tu Nombre
                    </label>
                    <input 
                      required
                      type="text" 
                      placeholder="Enrique Bermúdez"
                      className="w-full h-20 bg-[#fdfaf3] rounded-3xl px-8 text-[#704e34] border-4 border-transparent focus:border-[#ffa602] outline-none transition-all placeholder:text-[#704e34]/20 shadow-inner text-xl font-bold"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.3em] text-[#c2b8a3] ml-4">
                      Tu Correo
                    </label>
                    <input 
                      required
                      type="email" 
                      placeholder="hola@melodia.com"
                      className="w-full h-20 bg-[#fdfaf3] rounded-3xl px-8 text-[#704e34] border-4 border-transparent focus:border-[#ffa602] outline-none transition-all placeholder:text-[#704e34]/20 shadow-inner text-xl font-bold"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-[#c2b8a3] ml-4">
                    Tu Mensaje
                  </label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Cuéntanos tu historia o proyecto..."
                    className="w-full bg-[#fdfaf3] rounded-[3rem] p-8 text-[#704e34] border-4 border-transparent focus:border-[#ffa602] outline-none transition-all placeholder:text-[#704e34]/20 shadow-inner resize-none text-xl font-bold leading-relaxed"
                  />
                </div>
              </div>
              
              <CustomButton 
                type="submit"
                className="w-full h-24 text-lg tracking-[0.3em] bg-[#ffa602] text-[#704e34] hover:bg-white hover:scale-[1.02] transition-all shadow-2xl font-black uppercase rounded-3xl"
                icon={<Send size={28} className="stroke-[3px]" />}
              >
                ENVIAR RELATO
              </CustomButton>
              
              <div className="pt-10 border-t border-white/5 flex flex-col items-center">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#c2b8a3]/40 mb-8">
                  ¿Prefieres hablar ya mismo?
                </p>
                <motion.a 
                  href="https://wa.me/573000000000"
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="inline-flex items-center gap-6 text-[#ffa602] font-black italic text-3xl group"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#667d13] group-hover:text-white transition-all shadow-lg border border-white/10">
                    <Phone size={32} />
                  </div>
                  <span className="tracking-tighter">WhatsApp Directo</span>
                </motion.a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
