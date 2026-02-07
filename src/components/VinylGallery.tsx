import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { CustomButton } from './CustomButton';
import { Music, Podcast, BookOpen, X, Play, Heart, Share2, Clock, Calendar, Disc } from 'lucide-react';

const contentItems = [
  {
    id: 1,
    type: "proyecto",
    title: "Voces de la Montaña",
    artist: "Ensamble Penca",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzcwMTU0MDM3fDA",
    description: "Un viaje sonoro por las raíces de Itagüí, fusionando folclore con ritmos urbanos modernos.",
    tracks: [
      { title: "Canto al Alba", duration: "3:45", plays: "12k" },
      { title: "Raíces Profundas", duration: "4:12", plays: "8k" },
      { title: "Viento de Itagüí", duration: "2:58", plays: "15k" },
      { title: "Penca en Flor", duration: "5:20", plays: "5k" }
    ]
  },
  {
    id: 2,
    type: "relato",
    title: "Renacer del Vinilo",
    artist: "Cultura & Arte",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzcwMTU0MDQxfDA",
    description: "Artículo sobre cómo las nuevas generaciones están conectando con lo análogo en el corazón de Medellín.",
    content: "En la era digital, lo táctil vuelve a ser revolucionario. Este relato explora el resurgimiento de los prensajes físicos y el ritual de la aguja sobre el surco en nuestra comunidad..."
  },
  {
    id: 3,
    type: "proyecto",
    title: "Eco Sonoro",
    artist: "Raíces Vivas",
    year: "2023",
    cover: "https://images.unsplash.com/photo-1557683316-973673baf926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwYmFja2dyb3VuZHxlbn8xfHx8fDE3NzAxNTQwMzd8MA",
    description: "Producción experimental que utiliza sonidos de la naturaleza grabados en la Casa Hogar.",
    tracks: [
      { title: "Lluvia sobre Barro", duration: "6:15", plays: "2k" },
      { title: "Pájaros de la Tarde", duration: "4:40", plays: "1k" },
      { title: "Viento en el Jardín", duration: "5:30", plays: "3k" }
    ]
  },
  {
    id: 4,
    type: "relato",
    title: "Raíces Sonoras",
    artist: "Penca Podcast",
    year: "Episodio 12",
    cover: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZXxlbn8xfHx8fDE3NzAxNTQwNDF8MA",
    description: "Escucha las voces de nuestra comunidad creativa en este episodio especial sobre música y vida.",
    content: "Conversamos con los abuelos de la Casa Hogar San Joaquín sobre sus memorias musicales y cómo el arte les ha permitido mantener viva su esencia a través de las décadas."
  },
  {
    id: 5,
    type: "proyecto",
    title: "Pulso Urbano",
    artist: "Sexteto Libertad",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHZpbnlsJTIwY292ZXJ8ZW58MXx8fHwxNzcwMTU0MDM3fDA",
    description: "Jazz contemporáneo grabado íntegramente en nuestros estudios con equipos análogos.",
    tracks: [
      { title: "Calle 54", duration: "7:12", plays: "9k" },
      { title: "Sombra y Luz", duration: "5:45", plays: "6k" },
      { title: "Nocturno Itagüí", duration: "6:30", plays: "4k" }
    ]
  },
  {
    id: 6,
    type: "relato",
    title: "Guía de Grabación",
    artist: "Técnica Creativa",
    year: "Blog Post",
    cover: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNvcmRpbmclMjBzdHVkaW8lMjBtaWNyb3Bob25lfGVufDF8fHx8MTc3MDE1NDA0MXww",
    description: "5 consejos esenciales para que tu próxima sesión en el estudio sea verdaderamente productiva.",
    content: "La preparación es la clave del éxito en el estudio. Desde el mantenimiento de los instrumentos hasta el descanso auditivo, aquí te contamos cómo maximizar tu tiempo..."
  }
];

const ArchiveView = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-12 overflow-hidden"
        >
          <motion.div 
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="relative w-full max-w-7xl h-[90vh] md:h-full bg-zinc-950 rounded-t-[3rem] md:rounded-[3rem] overflow-hidden flex flex-col border border-white/10 shadow-[0_-50px_100px_-20px_rgba(0,0,0,0.5)]"
          >
            {/* Spotify Style Header */}
            <div className="relative h-64 md:h-96 flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-b from-[#667d13]/40 to-zinc-950" />
              <img 
                src="https://images.unsplash.com/photo-1514525253361-bee8a187499b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MXx8fHwxNzc0MzE0ODQyfDA" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay grayscale"
                alt="Background"
              />
              
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all z-20 group"
              >
                <X size={28} className="group-hover:rotate-90 transition-transform" />
              </button>

              <div className="absolute bottom-12 left-8 md:left-16 right-8 flex flex-col md:flex-row items-end gap-10">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform rotate-[-2deg] flex-shrink-0">
                  <img src={contentItems[0].cover} className="w-full h-full object-cover" alt="Playlist Cover" />
                </div>
                <div className="flex-grow pb-4">
                  <span className="text-white/60 text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Archivo Histórico</span>
                  <h3 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter italic">Cosecha Penca</h3>
                  <div className="flex flex-wrap items-center gap-6 text-white/80 text-sm font-bold">
                    <div className="flex items-center gap-2">
                      <Disc size={18} className="text-[#667d13]" />
                      <span>Flor de Penca Estudio</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-2">
                      <Music size={18} className="text-[#ffa602]" />
                      <span>715 producciones</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-[#da6b64]" />
                      <span>Más de 24h de arte</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content List */}
            <div className="flex-grow overflow-y-auto no-scrollbar p-8 md:p-16">
              <div className="flex items-center gap-8 mb-16">
                <button className="w-20 h-20 bg-[#667d13] rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-[0_0_30px_rgba(102,125,19,0.3)]">
                  <Play size={32} fill="currentColor" />
                </button>
                <button className="text-white/60 hover:text-white transition-colors">
                  <Heart size={32} />
                </button>
                <button className="text-white/60 hover:text-white transition-colors">
                  <Share2 size={32} />
                </button>
              </div>

              <div className="grid grid-cols-[50px_1fr_1fr_120px] gap-6 text-white/40 text-[10px] font-bold uppercase tracking-widest mb-6 px-4 border-b border-white/10 pb-4">
                <span>#</span>
                <span>Título</span>
                <span className="hidden md:block">Álbum / Origen</span>
                <span className="text-right flex justify-end gap-2 items-center"><Clock size={14} /> Duración</span>
              </div>

              <div className="space-y-2">
                {contentItems.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group grid grid-cols-[50px_1fr_1fr_120px] gap-6 items-center p-4 rounded-xl hover:bg-white/5 shadow-sm transition-all cursor-pointer"
                  >
                    <span className="text-white/20 group-hover:text-[#667d13] transition-colors font-bold">{i + 1}</span>
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-white/5">
                        <img src={item.cover} className="w-full h-full object-cover" alt={item.title} />
                      </div>
                      <div>
                        <h4 className="text-white font-bold group-hover:text-[#667d13] transition-colors">{item.title}</h4>
                        <p className="text-white/40 text-xs italic">{item.artist}</p>
                      </div>
                    </div>
                    <div className="hidden md:block">
                      <span className="text-white/60 text-sm font-medium">{item.type === 'proyecto' ? 'Cosecha ' + item.year : 'Relato Vivo'}</span>
                    </div>
                    <div className="text-right text-white/40 text-sm font-mono">
                      {item.type === 'proyecto' ? '04:20' : '8 min'}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Showcase section similar to YouTube Eladio image */}
              <div className="mt-32">
                <h4 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 italic">
                  <Podcast size={28} className="text-[#da6b64]" />
                  Recomendados para ti
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {contentItems.slice(0, 4).map((item) => (
                    <div key={'rec-'+item.id} className="group cursor-pointer">
                      <div className="aspect-video rounded-2xl overflow-hidden relative mb-4 border border-white/10">
                        <img src={item.cover} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 grayscale-[0.5] group-hover:grayscale-0" alt={item.title} />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-white text-[10px] font-bold">
                          {item.type === 'proyecto' ? 'VISUALIZER' : 'DOCUMENTAL'}
                        </div>
                      </div>
                      <h5 className="text-white font-bold mb-2 group-hover:text-[#ffa602] transition-colors">{item.title}</h5>
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2 italic">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export function VinylGallery() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("todos");
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  const filteredItems = filter === "todos" 
    ? contentItems 
    : contentItems.filter(item => item.type === filter);

  return (
    <SectionWrapper id="galeria" className="py-40 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-sm font-bold uppercase tracking-[0.5em] text-[#da6b64] mb-4 block"
            >
              Cosecha & Historias
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-9xl text-[#704e34] font-creative italic leading-tight"
            >
              Galería & Relatos
            </motion.h2>
          </div>
          
          <div className="flex gap-4">
            {["todos", "proyecto", "relato"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  filter === f 
                  ? "bg-[#667d13] text-white" 
                  : "bg-white text-[#704e34] border border-[#704e34]/10 hover:border-[#667d13]"
                }`}
              >
                {f === "todos" ? "Ver Todo" : f === "proyecto" ? "Proyectos" : "Relatos"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-y-24 gap-x-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onMouseEnter={() => setActiveId(item.id)}
                onMouseLeave={() => setActiveId(null)}
                className="relative group cursor-pointer"
              >
                {/* Vinyl Plate Background */}
                <motion.div 
                  animate={{ 
                    x: activeId === item.id ? 40 : 0,
                    rotate: activeId === item.id ? 180 : 0
                  }}
                  className="absolute top-4 right-0 w-full aspect-square bg-zinc-900 rounded-full shadow-2xl -z-10 overflow-hidden border-4 border-zinc-800"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1/3 h-1/3 bg-zinc-800 rounded-full border border-zinc-700 flex items-center justify-center">
                      <div className="w-4 h-4 bg-zinc-600 rounded-full" />
                    </div>
                  </div>
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,transparent_20%,black_100%)]" />
                </motion.div>

                {/* Content Cover */}
                <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-square bg-white border border-[#704e34]/5">
                  <motion.img 
                    animate={{ scale: activeId === item.id ? 1.1 : 1 }}
                    src={item.cover} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-all duration-700"
                  />
                  
                  {/* Type Badge */}
                  <div className="absolute top-6 left-6 z-20">
                    <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg flex items-center gap-2">
                      {item.type === "proyecto" ? (
                        <Music size={16} className="text-[#667d13]" />
                      ) : (
                        <BookOpen size={16} className="text-[#da6b64]" />
                      )}
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#704e34]">
                        {item.type}
                      </span>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <AnimatePresence>
                    {activeId === item.id && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[#704e34]/80 backdrop-blur-sm p-8 flex flex-col justify-end text-white"
                      >
                        <motion.p 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          className="text-xs font-bold uppercase tracking-widest mb-2 text-[#ffa602]"
                        >
                          {item.artist} • {item.year}
                        </motion.p>
                        <motion.h4 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="text-2xl font-bold mb-4"
                        >
                          {item.title}
                        </motion.h4>
                        <motion.p 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="text-sm opacity-80 leading-relaxed italic"
                        >
                          {item.description}
                        </motion.p>
                        
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="mt-6"
                        >
                          <button className="flex items-center gap-2 text-[#ffa602] font-bold text-xs uppercase tracking-widest">
                            {item.type === "proyecto" ? "Escuchar Obra" : "Leer Relato"} 
                            <span className="text-lg">→</span>
                          </button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Label (Visible when not active) */}
                <div className="mt-8 transition-opacity duration-300">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xl font-bold text-[#704e34]">{item.title}</h4>
                      <p className="text-sm opacity-60 italic">{item.artist}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 flex justify-center"
        >
          <CustomButton 
            onClick={() => setIsArchiveOpen(true)}
            variant="outline" 
            className="h-20 px-16 text-lg border-2"
          >
            Explorar Archivo Completo
          </CustomButton>
        </motion.div>
      </div>

      <ArchiveView isOpen={isArchiveOpen} onClose={() => setIsArchiveOpen(false)} />
    </SectionWrapper>
  );
}
