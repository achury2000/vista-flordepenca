import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  
  const waveColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 0.9],
    ["#667d13", "#ffa602", "#da6b64", "#704e34"]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; type: 'note' | 'dot' }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25,
          opacity: Math.random() * 0.4 + 0.1,
          type: Math.random() > 0.7 ? 'note' : 'dot'
        });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw Sound Waves (Animated lines)
      ctx.strokeStyle = '#704e3422';
      ctx.lineWidth = 1;
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        for (let i = 0; i < canvas.width; i += 5) {
          const y = (canvas.height / 2) + 
                    Math.sin(i * 0.01 + time * 0.001 + j) * 50 * Math.sin(time * 0.0005) +
                    Math.sin(i * 0.02 - time * 0.0008) * 20;
          if (i === 0) ctx.moveTo(i, y + (j * 100 - 100));
          else ctx.lineTo(i, y + (j * 100 - 100));
        }
        ctx.stroke();
      }
      
      // Draw Particles
      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#704e34';
        
        if (p.type === 'note') {
          ctx.font = `${p.size * 12}px serif`;
          ctx.fillText('♪', p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    window.addEventListener('resize', resize);
    draw(0);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0" style={{ overflow: 'hidden' }}>
      <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />
      
      {/* Animated Sound Wave Background Overlay */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, transparent 0%, currentColor 100%)`,
          color: waveColor
        }}
      />
      
      {/* Warm Light Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.25, 0.1],
          x: [0, 80, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-[#ffa602] blur-[150px]"
      />
      <motion.div 
        animate={{ 
          scale: [1.3, 1, 1.3],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -60, 0],
          y: [0, -70, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-[#da6b64] blur-[150px]"
      />
    </div>
  );
}
