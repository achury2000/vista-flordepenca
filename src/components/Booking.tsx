import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionWrapper } from './SectionWrapper';
import { CustomButton } from './CustomButton';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Check, Info, X, Upload, Send, User, Mail, Phone, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const slots = ["09:00", "11:00", "14:00", "16:00", "18:00", "20:00"];

interface BookingData {
  id: string;
  date: string;
  slot: string;
  name: string;
  email: string;
  phone: string;
}

export function Booking() {
  const [viewDate, setViewDate] = useState(new Date(2026, 1, 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [serverBookings, setServerBookings] = useState<BookingData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthName = viewDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' });

  const fetchBookings = async () => {
    if (!projectId) {
      console.error("Supabase Project ID is missing");
      return;
    }
    
    const url = `https://${projectId}.supabase.co/functions/v1/make-server-6d3e70a5/bookings`;
    
    try {
      setError(null);
      const response = await fetch(url, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${publicAnonKey}`,
          'apikey': publicAnonKey, // Se incluye también como apikey por redundancia
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setServerBookings(Array.isArray(data) ? data : []);
      } else {
        const errText = await response.text();
        console.error("Server error:", errText);
        setError("No se pudo conectar con el servidor de reservas.");
      }
    } catch (err) {
      console.error("Network error fetching bookings:", err);
      setError("Error de red: No se pudo alcanzar el servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 60000); // Cada minuto para no saturar
    return () => clearInterval(interval);
  }, []);

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    let startOffset = firstDayOfMonth.getDay(); 
    startOffset = startOffset === 0 ? 6 : startOffset - 1;
    const days = [];
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let d = 1; d <= lastDayOfMonth.getDate(); d++) days.push(new Date(year, month, d));
    return days;
  }, [viewDate]);

  const handlePrevMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));

  const isDayFullyBooked = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return serverBookings.filter(b => b.date === dateStr).length >= slots.length;
  };

  const isSlotBooked = (date: Date, slot: string) => {
    const dateStr = date.toISOString().split('T')[0];
    return serverBookings.some(b => b.date === dateStr && b.slot === slot);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receipt) {
      toast.error("Por favor adjunta el comprobante de pago");
      return;
    }

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const dateStr = selectedDate!.toISOString().split('T')[0];

    setIsSubmitting(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-6d3e70a5/bookings`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${publicAnonKey}`,
          'apikey': publicAnonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          date: dateStr,
          slot: selectedSlot,
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone')
        })
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("¡Reserva completada!", {
          description: "La disponibilidad se ha actualizado para todos.",
          duration: 5000
        });
        await fetchBookings();
        setIsCheckingOut(false);
        setSelectedDate(null);
        setSelectedSlot(null);
        setReceipt(null);
      } else {
        toast.error(result.error || "Error al procesar reserva");
      }
    } catch (err) {
      toast.error("Error de conexión al enviar reserva");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="reservas" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
        <div className="text-center lg:text-left">
          <motion.span className="text-xs font-bold uppercase tracking-[0.5em] text-[#ffa602] mb-6 block">Ecosistema Vivo</motion.span>
          <motion.h2 className="text-6xl md:text-8xl text-[#704e34] font-creative italic mb-10">Agenda tu Espacio</motion.h2>
          <p className="text-xl text-[#704e34]/70 italic mb-12 max-w-xl mx-auto lg:mx-0">
            Sincronización total con la nube. Cada vez que alguien reserva, el calendario se actualiza al instante para toda la comunidad.
          </p>
          
          {error && (
            <div className="flex items-center gap-4 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 mb-8">
              <AlertCircle size={20} />
              <p className="text-sm font-bold">{error}</p>
              <button onClick={fetchBookings} className="ml-auto underline text-xs">Reintentar</button>
            </div>
          )}
        </div>

        <motion.div className="bg-[#fdfaf3] p-10 md:p-14 rounded-[4rem] shadow-2xl border border-[#704e34]/10 relative min-h-[600px] flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-[#704e34]/40">
              <Loader2 className="animate-spin mb-4" size={48} />
              <p className="font-bold italic">Cargando disponibilidad...</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-bold text-[#704e34] capitalize">{monthName}</h3>
                <div className="flex gap-2">
                  <button onClick={handlePrevMonth} className="p-2 hover:bg-white rounded-full text-[#704e34]"><ChevronLeft size={24} /></button>
                  <button onClick={handleNextMonth} className="p-2 hover:bg-white rounded-full text-[#704e34]"><ChevronRight size={24} /></button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-3 mb-10">
                {calendarDays.map((date, idx) => {
                  if (!date) return <div key={`empty-${idx}`} />;
                  const isPast = date < today;
                  const dayFull = isDayFullyBooked(date);
                  const isSelected = selectedDate?.getTime() === date.getTime();
                  return (
                    <button
                      key={date.toISOString()}
                      disabled={isPast || dayFull}
                      onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                      className={`aspect-square rounded-2xl flex items-center justify-center text-sm font-bold transition-all relative ${
                        isSelected ? 'bg-[#667d13] text-white shadow-lg' : 
                        dayFull ? 'bg-[#da6b64]/10 text-[#da6b64] cursor-not-allowed' :
                        isPast ? 'opacity-20 cursor-not-allowed grayscale' : 
                        'bg-white text-[#704e34] hover:border-[#667d13] border border-transparent'
                      }`}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {selectedDate && (
                  <motion.div className="space-y-8" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="grid grid-cols-3 gap-3">
                      {slots.map(s => {
                        const booked = isSlotBooked(selectedDate, s);
                        return (
                          <button
                            key={s}
                            disabled={booked}
                            onClick={() => setSelectedSlot(s)}
                            className={`py-3 rounded-xl text-xs font-bold transition-all border ${
                              booked ? 'bg-gray-100 text-gray-400 cursor-not-allowed line-through' :
                              selectedSlot === s ? 'bg-[#704e34] text-white border-transparent' : 'bg-white text-[#704e34] border-[#704e34]/10'
                            }`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                    <CustomButton 
                      onClick={() => setIsCheckingOut(true)}
                      className="w-full h-20 text-xs tracking-widest bg-[#ffa602] text-[#704e34]"
                      icon={<Check size={18} />}
                    >
                      CONFIRMAR RESERVA
                    </CustomButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {isCheckingOut && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !isSubmitting && setIsCheckingOut(false)} className="absolute inset-0 bg-[#704e34]/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative bg-[#fdfaf3] w-full max-w-2xl rounded-[4rem] p-10 md:p-16 shadow-2xl overflow-y-auto max-h-[90vh]">
              {!isSubmitting && <button onClick={() => setIsCheckingOut(false)} className="absolute top-10 right-10 p-3 bg-white rounded-full text-[#704e34] shadow-md z-20"><X size={24} /></button>}
              <div className="mb-10"><h3 className="text-4xl md:text-6xl font-creative italic text-[#704e34]">Diligencia tu Reserva</h3></div>
              <form onSubmit={handleFinalSubmit} className="space-y-10">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.3em] text-[#704e34] ml-4 flex items-center gap-2"><User size={14} className="text-[#ffa602]" /> NOMBRE COMPLETO</label>
                    <input name="name" required className="w-full h-20 bg-white rounded-3xl px-8 text-[#704e34] border-2 border-[#704e34]/10 outline-none font-bold text-lg" placeholder="Ej. Enrique Bermúdez" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-[0.3em] text-[#704e34] ml-4 flex items-center gap-2"><Mail size={14} className="text-[#ffa602]" /> CORREO</label>
                      <input name="email" required type="email" className="w-full h-20 bg-white rounded-3xl px-8 text-[#704e34] border-2 border-[#704e34]/10 outline-none font-bold text-lg" placeholder="hola@melodia.com" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-[0.3em] text-[#704e34] ml-4 flex items-center gap-2"><Phone size={14} className="text-[#ffa602]" /> TELÉFONO</label>
                      <input name="phone" required type="tel" className="w-full h-20 bg-white rounded-3xl px-8 text-[#704e34] border-2 border-[#704e34]/10 outline-none font-bold text-lg" placeholder="+57 300..." />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.3em] text-[#704e34] ml-4">COMPROBANTE DE PAGO</label>
                    <div onClick={() => !isSubmitting && fileInputRef.current?.click()} className={`w-full p-12 border-4 border-dashed rounded-[3rem] flex flex-col items-center justify-center gap-4 cursor-pointer transition-all bg-white/50 ${receipt ? 'border-[#667d13] bg-[#667d13]/5' : 'border-[#704e34]/10 hover:border-[#ffa602]'}`}>
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => setReceipt(e.target.files?.[0] || null)} />
                      {receipt ? <><Check size={40} className="text-[#667d13]" /><p className="text-[#667d13] font-black">{receipt.name}</p></> : <><Upload size={40} className="text-[#ffa602]" /><p className="text-[#704e34] font-black">Sube el comprobante</p></>}
                    </div>
                  </div>
                </div>
                <CustomButton disabled={isSubmitting} type="submit" className="w-full h-24 text-xl tracking-[0.4em] bg-[#ffa602] text-[#704e34] shadow-2xl font-black uppercase rounded-[2rem] disabled:opacity-50" icon={isSubmitting ? <Loader2 className="animate-spin" size={28} /> : <Send size={28} />}>
                  {isSubmitting ? "ENVIANDO..." : "FINALIZAR RESERVA"}
                </CustomButton>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
