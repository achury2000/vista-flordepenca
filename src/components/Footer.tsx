import React from 'react';
import { motion } from 'motion/react';
import { HandDrawnIcon } from './HandDrawnIcon';
import { Mail, Phone, MapPin, Instagram, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-transparent pt-40 pb-12 border-t border-[#704e34]/10 w-full">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-6xl text-[#704e34] font-creative italic mb-8">Flor de Penca</h2>
            <p className="text-xl text-[#704e34]/60 italic max-w-sm mb-12">
              Cultivando música, cultura y comunidad desde el corazón de Itagüí. Cada raíz es un relato.
            </p>
            <div className="flex gap-4">
              <motion.a 
                whileHover={{ scale: 1.1, rotate: -10 }}
                href="#" className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#667d13] border border-transparent hover:border-[#667d13] transition-all"
              >
                <HandDrawnIcon name="instagram" size={24} color="#667d13" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, rotate: 10 }}
                href="#" className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#da6b64] border border-transparent hover:border-[#da6b64] transition-all"
              >
                <HandDrawnIcon name="music" size={24} color="#da6b64" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, rotate: -5 }}
                href="#" className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#ffa602] border border-transparent hover:border-[#ffa602] transition-all"
              >
                <HandDrawnIcon name="lightbulb" size={24} color="#ffa602" />
              </motion.a>
            </div>
          </div>

          {/* Quick Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#704e34]/40 mb-10">Contacto Rápido</h4>
            <div className="space-y-8">
              <a href="mailto:hola@flordepenca.com" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#da6b64] group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <span className="text-[#704e34] font-medium group-hover:text-[#da6b64] transition-colors italic">hola@flordepenca.com</span>
              </a>
              <a href="https://wa.me/573000000000" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#667d13] group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <span className="text-[#704e34] font-medium group-hover:text-[#667d13] transition-colors italic">+57 300 000 0000</span>
              </a>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#ffa602] group-hover:scale-110 transition-transform">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-[#704e34] font-medium block italic">Cra. 54 #78-58</span>
                  <span className="text-[#704e34]/40 text-[10px] font-bold uppercase tracking-widest">Itagüí, Antioquia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#704e34]/40 mb-10">Navegación</h4>
            <nav className="flex flex-col gap-4 text-[#704e34] font-bold text-sm">
              <a href="#historia" className="hover:text-[#667d13] transition-colors italic">Nuestra Historia</a>
              <a href="#servicios" className="hover:text-[#667d13] transition-colors italic">Servicios Creativos</a>
              <a href="#cafe" className="hover:text-[#667d13] transition-colors italic">Café Raíces</a>
              <a href="#galeria" className="hover:text-[#667d13] transition-colors italic">Galería & Relatos</a>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-[#704e34]/10">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#704e34]/40">
            © 2026 FLOR DE PENCA • TODOS LOS SONIDOS RESERVADOS
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-[#704e34]/40">
            <a href="#" className="hover:text-[#704e34] transition-colors">Privacidad</a>
            <a href="#" className="hover:text-[#704e34] transition-colors">Términos</a>
          </div>
          <button 
            onClick={scrollToTop}
            className="p-4 bg-white rounded-2xl shadow-xl text-[#704e34] hover:bg-[#667d13] hover:text-white transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
