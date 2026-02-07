import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { CustomButton } from './CustomButton';
import { Coffee, Leaf, Beer, Pizza, Wine, X, Utensils, UtensilsCrossed, Star, ChefHat } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const menuItems = [
  { 
    category: "Café", 
    color: "#c2b8a3", 
    accent: "#704e34",
    secondary: "#9c7c5f",
    items: [
      { name: "Penca Especial", price: "$6.500", desc: "Tostión media con notas a panela y frutos rojos." },
      { name: "Cáscara de Café", price: "$4.000", desc: "Infusión dulce y refrescante de la cereza." },
      { name: "Latte Raíz", price: "$7.500", desc: "Doble shot con leche cremada y toque de canela." }
    ],
    fullItems: [
      { name: "Expresso Doble", price: "$5.000", desc: "Concentrado y potente selección origen único." },
      { name: "Cappuccino Tradicional", price: "$7.000", desc: "Balance perfecto de leche y café." },
      { name: "Mocaccino Cacao", price: "$8.500", desc: "Con chocolate amargo artesanal al 70%." },
      { name: "Cold Brew de la Casa", price: "$9.000", desc: "12 horas de extracción en frío." }
    ]
  },
  { 
    category: "Aromáticas", 
    color: "#b4c391", 
    accent: "#667d13",
    secondary: "#8ea33c",
    items: [
      { name: "Hierbabuena & Jengibre", price: "$4.500", desc: "Infusión fresca y digestiva cultivada localmente." },
      { name: "Flor de Jamaica", price: "$5.000", desc: "Infusión cítrica y antioxidante, ideal para refrescar el alma." },
      { name: "Mezcla de la Abuela", price: "$4.800", desc: "Albahaca, toronjil y un toque de miel orgánica." }
    ],
    fullItems: [
      { name: "Cidrón & Limonaria", price: "$4.500", desc: "Relajante y aromática de nuestro huerto." },
      { name: "Té Chai Artesanal", price: "$9.000", desc: "Especias molidas en piedra y leche de avena." },
      { name: "Matcha de la Montaña", price: "$11.000", desc: "Grado ceremonial con miel de agave." }
    ]
  },
  { 
    category: "Para Picar", 
    color: "#e2b6b2", 
    accent: "#da6b64",
    secondary: "#e88d87",
    items: [
      { name: "Tabla de Quesos Local", price: "$18.000", desc: "Selección de quesos artesanales de Itagüí." },
      { name: "Empanaditas de Maíz", price: "$12.000", desc: "Cinco unidades con hogao de la casa." },
      { name: "Patacones con Hogao", price: "$9.000", desc: "Crujientes con salsa criolla tradicional." }
    ],
    fullItems: [
      { name: "Hummus de Garbanzo", price: "$15.000", desc: "Con aceite de oliva y pan pita artesanal." },
      { name: "Chorizos de la Vereda", price: "$22.000", desc: "Tres unidades con arepa de choclo." },
      { name: "Tostadas de Masa Madre", price: "$16.000", desc: "Aguacate, semillas y aceite de sésamo." }
    ]
  },
  { 
    category: "Bebidas", 
    color: "#c2d6e3", 
    accent: "#0369a1",
    secondary: "#7dd3fc",
    items: [
      { name: "Limonada de Coco", price: "$9.500", desc: "Cremosa y refrescante con leche de coco natural." },
      { name: "Vino de la Casa", price: "$15.000", desc: "Copa de tinto o blanco seleccionado." },
      { name: "Jugo Natural", price: "$7.000", desc: "Fruta de temporada en agua o leche." }
    ],
    fullItems: [
      { name: "Sangría de Frutos Rojos", price: "$28.000", desc: "Copa generosa con trozos de fruta fresca." },
      { name: "Soda Saborizada", price: "$8.500", desc: "Frutos rojos, maracuyá o lychee." },
      { name: "Agua con Gas Manantial", price: "$5.000", desc: "Presentación en vidrio de 300ml." }
    ]
  },
  { 
    category: "Cervezas", 
    color: "#e6c99c", 
    accent: "#ffa602",
    secondary: "#ffbf47",
    items: [
      { name: "Pilsen Tradicional", price: "$7.000", desc: "La clásica de nuestra tierra, servida bien fría." },
      { name: "IPA Raíz", price: "$12.500", desc: "Cerveza artesanal intensa con notas herbales." },
      { name: "Stout Montañera", price: "$11.000", desc: "Cuerpo robusto con aromas a cacao y malta tostada." }
    ],
    fullItems: [
      { name: "BBC Monserrate", price: "$13.000", desc: "Roja clásica bogotana." },
      { name: "Club Colombia", price: "$8.000", desc: "Dorada, Roja o Negra." },
      { name: "Michelada Penca", price: "$3.500", desc: "Adición de sal, limón y pimienta." }
    ]
  }
];

const FullMenuModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#704e34]/95 backdrop-blur-xl"
      />
      
      <motion.div 
        initial={{ y: 50, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 50, scale: 0.95, opacity: 0 }}
        className="relative bg-[#fdfaf3] w-full max-w-5xl h-[90vh] rounded-[3rem] md:rounded-[4rem] shadow-2xl overflow-hidden border-4 border-[#ffa602]/20 flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-8 md:p-12 border-b border-[#704e34]/10 bg-white flex justify-between items-center relative z-10">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.4em] text-[#ffa602]">Experiencia Gastronómica</span>
            <h3 className="text-4xl md:text-6xl font-creative italic text-[#704e34] mt-1">Carta Completa</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-4 bg-[#704e34] text-white rounded-full hover:bg-[#da6b64] transition-all shadow-lg"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-16 custom-scrollbar">
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
            {menuItems.map((cat, idx) => (
              <div key={cat.category} className="space-y-10">
                <div className="flex items-center gap-6">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0"
                    style={{ backgroundColor: cat.accent }}
                  >
                    {idx === 0 && <Coffee size={32} />}
                    {idx === 1 && <Leaf size={32} />}
                    {idx === 2 && <Utensils size={32} />}
                    {idx === 3 && <Wine size={32} />}
                    {idx === 4 && <Beer size={32} />}
                  </div>
                  <h4 className="text-4xl font-bold text-[#704e34] uppercase tracking-tighter">
                    {cat.category}
                  </h4>
                </div>

                <div className="space-y-8 pl-4">
                  {[...cat.items, ...(cat.fullItems || [])].map((item, i) => (
                    <div key={item.name} className="group/item">
                      <div className="flex justify-between items-baseline gap-4 mb-2">
                        <h5 className="text-xl md:text-2xl font-bold text-[#704e34] group-hover/item:text-[#667d13] transition-colors uppercase tracking-tight">
                          {item.name}
                        </h5>
                        <div className="flex-grow border-b-2 border-dotted border-[#704e34]/10" />
                        <span className="text-xl md:text-2xl font-black text-[#ffa602]">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-sm md:text-base italic text-[#704e34]/60 max-w-md">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-[#667d13]/5 rounded-[3rem] border-2 border-dashed border-[#667d13]/20 text-center">
            <ChefHat size={48} className="mx-auto text-[#667d13] mb-6" />
            <p className="text-[#704e34] font-bold italic text-xl max-w-2xl mx-auto">
              "En Flor de Penca, cada ingrediente cuenta una historia de nuestra montaña. Todos nuestros productos son adquiridos directamente de productores locales de Itagüí y San Antonio de Prado."
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-8 bg-white border-t border-[#704e34]/10 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#704e34]/40">
            Precios sujetos a cambio • Menú de Temporada 2026
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BackgroundLiquid = ({ activeTab }: { activeTab: number }) => {
  const current = menuItems[activeTab];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          x: [-50, 150, 0, -50],
          y: [-50, 50, 150, -50],
          scale: [1, 1.4, 1.2, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-15%] left-[-15%] w-[70%] h-[70%] rounded-full blur-[140px] opacity-40 transition-colors duration-1000"
        style={{ backgroundColor: current.accent }}
      />
      <motion.div
        animate={{
          x: [50, -100, 100, 50],
          y: [50, 150, -50, 50],
          scale: [1, 1.3, 1.5, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-15%] right-[-15%] w-[70%] h-[70%] rounded-full blur-[140px] opacity-40 transition-colors duration-1000"
        style={{ backgroundColor: current.secondary }}
      />
    </div>
  );
};

const Smoke = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(10)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 150, x: 0, scale: 0.5 }}
        animate={{ 
          opacity: [0, 0.4, 0], 
          y: -400, 
          x: [0, Math.sin(i) * 120, 0],
          scale: [0.5, 2.5, 3.5]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: i * 0.5, ease: "easeOut" }}
        className="absolute bottom-0 left-[15%] md:left-[35%] w-64 h-64 bg-white/30 rounded-full blur-[70px]"
      />
    ))}
  </div>
);

const FallingLeaves = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: -100, x: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
        animate={{ 
          y: ["-10%", "110%"], 
          x: [`${Math.random() * 100}%`, `${Math.random() * 100 + (Math.random() - 0.5) * 20}%`],
          rotate: 1080,
          opacity: [0, 0.6, 0]
        }}
        transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: i * 0.3 }}
        className="absolute text-[#667d13]"
      >
        <Leaf size={32 + Math.random() * 24} />
      </motion.div>
    ))}
  </div>
);

const FireParticles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(40)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0, y: "100%", x: `${Math.random() * 100}%` }}
        animate={{ 
          opacity: [0, 1, 0.8, 0], 
          scale: [0.5, 1.8, 1, 0],
          y: ["100%", "-10%"],
          x: [`${Math.random() * 100}%`, `${Math.random() * 100 + (Math.random() - 0.5) * 30}%`]
        }}
        transition={{ duration: 2.5 + Math.random() * 2.5, repeat: Infinity, delay: Math.random() * 4 }}
        className="absolute w-4 h-4 bg-[#da6b64] rounded-full blur-[1.5px]"
      />
    ))}
  </div>
);

const BeerFill = () => (
  <div className="absolute inset-x-0 bottom-0 pointer-events-none h-full overflow-hidden">
    <motion.div
      initial={{ height: "0%" }}
      animate={{ height: "50%" }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#ffa602]/30 to-transparent blur-[80px]"
    />
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        animate={{ y: ["110%", "-10%"], opacity: [0, 0.7, 0], scale: [0.4, 1.5, 0.5] }}
        transition={{ duration: 2.5 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
        className="absolute w-8 h-8 bg-white/40 rounded-full blur-[3px]"
        style={{ left: `${Math.random() * 100}%` }}
      />
    ))}
  </div>
);

const FallingIce = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: -100, x: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
        animate={{ y: ["-10%", "110%"], rotate: 360, scale: [1, 1.4, 1], opacity: [0, 0.6, 0] }}
        transition={{ duration: 1.8 + Math.random() * 0.8, repeat: Infinity, delay: i * 0.3, ease: "linear" }}
        className="absolute w-14 h-14 bg-white/20 border border-white/30 rounded-3xl backdrop-blur-lg"
      />
    ))}
  </div>
);

export function CafeMenu() {
  const [activeTab, setActiveTab] = useState(0);
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);

  const renderAnimation = () => {
    switch(activeTab) {
      case 0: return <Smoke />;
      case 1: return <FallingLeaves />;
      case 2: return <FireParticles />;
      case 3: return <FallingIce />;
      case 4: return <BeerFill />;
      default: return null;
    }
  };

  return (
    <motion.section 
      id="cafe" 
      animate={{ backgroundColor: menuItems[activeTab].color }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="py-40 relative overflow-hidden min-h-screen w-full"
    >
      <BackgroundLiquid activeTab={activeTab} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
        >
          {renderAnimation()}
        </motion.div>
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          layout
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/50 backdrop-blur-3xl rounded-[4rem] p-8 md:p-20 border border-white/80 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative overflow-hidden group"
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16 relative z-10">
            <motion.div 
              key={`icon-${activeTab}`}
              initial={{ rotate: -20, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              className="w-28 h-28 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl mb-8 relative"
              style={{ backgroundColor: menuItems[activeTab].accent }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-[2.5rem] bg-current blur-2xl"
              />
              {activeTab === 0 && <Coffee size={56} />}
              {activeTab === 1 && <Leaf size={56} />}
              {activeTab === 2 && <Utensils size={56} />}
              {activeTab === 3 && <Wine size={56} />}
              {activeTab === 4 && <Beer size={56} />}
            </motion.div>
            
            <h2 
              className="text-7xl md:text-9xl font-creative italic mb-4 transition-colors duration-1000 tracking-tight"
              style={{ color: menuItems[activeTab].accent }}
            >
              Café Raíces
            </h2>
            <p className="text-[#704e34]/60 font-bold uppercase tracking-[0.3em] text-xs">Itagüí, Antioquia</p>
          </div>

          {/* Categories Navigation */}
          <div className="relative z-10 mb-24 overflow-x-auto md:overflow-visible no-scrollbar">
            <div className="flex md:flex-row flex-nowrap md:justify-center items-center gap-2 md:gap-4 min-w-max md:min-w-0 px-4 md:px-0">
              {menuItems.map((cat, idx) => (
                <button
                  key={cat.category}
                  onClick={() => setActiveTab(idx)}
                  className={`px-6 md:px-10 py-4 md:py-5 rounded-full text-[10px] md:text-[11px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] transition-all duration-500 border relative overflow-hidden flex-shrink-0 ${
                    activeTab === idx 
                      ? 'text-white border-transparent shadow-2xl scale-110' 
                      : 'bg-white/40 text-[#704e34] border-white/50 hover:bg-white/80'
                  }`}
                  style={{ backgroundColor: activeTab === idx ? cat.accent : undefined }}
                >
                  <span className="relative z-10">{cat.category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items List */}
          <div className="min-h-[400px] relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid md:grid-cols-1 gap-14"
              >
                {menuItems[activeTab].items.map((item, i) => (
                  <motion.div 
                    key={item.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group/item cursor-default"
                  >
                    <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-3">
                      <h4 
                        className="text-3xl md:text-4xl font-bold transition-all duration-500 group-hover/item:translate-x-3"
                        style={{ color: menuItems[activeTab].accent }}
                      >
                        {item.name}
                      </h4>
                      <div 
                        className="hidden md:block flex-grow border-b-2 border-dotted h-0 opacity-20"
                        style={{ borderColor: menuItems[activeTab].accent }}
                      />
                      <span className="text-2xl md:text-3xl font-bold" style={{ color: menuItems[activeTab].accent }}>
                        {item.price}
                      </span>
                    </div>
                    <p className="text-lg md:text-xl italic text-[#704e34]/70 max-w-3xl leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Footer Button */}
          <div className="mt-24 pt-20 border-t border-[#704e34]/15 text-center relative z-10">
            <CustomButton 
              onClick={() => setIsFullMenuOpen(true)}
              className="w-full md:w-auto px-20 h-24 text-sm tracking-[0.3em] bg-[#ffa602] text-[#704e34] hover:bg-[#704e34] hover:text-white transition-all shadow-xl font-black uppercase rounded-3xl"
              icon={<UtensilsCrossed size={22} />}
            >
              VER CARTA COMPLETA
            </CustomButton>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isFullMenuOpen && (
          <FullMenuModal 
            isOpen={isFullMenuOpen} 
            onClose={() => setIsFullMenuOpen(false)} 
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
