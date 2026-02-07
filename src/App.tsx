import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { Values } from './components/Values';
import { History } from './components/History';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Booking } from './components/Booking';
import { CafeMenu } from './components/CafeMenu';
import { VinylGallery } from './components/VinylGallery';
import { CommunityMap } from './components/CommunityMap';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Navbar as Navigation } from './components/Navbar';
import { AudioPlayer } from './components/AudioPlayer';
import { BackgroundEffects } from './components/BackgroundEffects';
import { FloatingVines } from './components/FloatingVines';
import { Toaster } from 'sonner@2.0.3';

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main
      style={{ width: '100%', maxWidth: '100vw', minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}
      className="bg-[#c2b8a3] selection:bg-[#667d13]/20 selection:text-[#704e34]"
    >
      <Toaster position="bottom-right" richColors />
      <Navigation />
      <BackgroundEffects />
      <FloatingVines />
      
      <div style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden', position: 'relative', zIndex: 10 }}>
        <Hero />
        <Values />
        <History />
        <Services />
        <Team />
        <Booking />
        <CafeMenu />
        <VinylGallery />
        <CommunityMap />
        <Contact />
        <Footer />
      </div>
      
      <AudioPlayer />
    </main>
  );
}
