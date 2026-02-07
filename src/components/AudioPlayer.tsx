import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, X, ChevronUp, ChevronDown } from 'lucide-react';

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm md:max-w-md px-4"
    >
      <motion.div 
        layout
        className="bg-[#704e34] text-white rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden"
      >
        <div className="p-4 flex items-center gap-4">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden"
          >
            <Music size={20} className="text-[#ffa602]" />
            {isPlaying && (
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-white"
              />
            )}
          </motion.div>
          
          <div className="flex-grow min-w-0">
            <h4 className="text-xs font-bold truncate tracking-widest">ECOS DE ITAGÜÍ</h4>
            <p className="text-[10px] opacity-60 truncate font-signature">Ensamble Flor de Penca</p>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><SkipBack size={18} /></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 bg-white text-[#704e34] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><SkipForward size={18} /></button>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              {isExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 pb-6"
            >
              <div className="h-[2px] w-full bg-white/10 rounded-full mb-4 relative overflow-hidden">
                <motion.div 
                  animate={{ width: isPlaying ? ['0%', '100%'] : '30%' }}
                  transition={{ duration: 120, ease: "linear", repeat: Infinity }}
                  className="absolute inset-y-0 left-0 bg-[#ffa602]" 
                />
              </div>
              <div className="flex justify-between text-[8px] font-bold opacity-40 uppercase tracking-widest">
                <span>01:42</span>
                <span>04:20</span>
              </div>
              
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 opacity-60">
                  <Volume2 size={14} />
                  <div className="w-16 h-[2px] bg-white/20 rounded-full">
                    <div className="w-1/2 h-full bg-white rounded-full" />
                  </div>
                </div>
                <span className="text-[8px] font-bold uppercase tracking-widest px-3 py-1 bg-white/10 rounded-full text-[#ffa602]">
                  Audio 3D Activado
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
