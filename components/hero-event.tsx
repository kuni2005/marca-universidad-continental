'use client'
import { Button } from "@/components/ui/button"
import { useEffect, useState, useRef } from "react"
import { useInView } from "@/lib/useInView"

// Componente para animar el texto como si se estuviera escribiendo
function TypedText({ text, delay = 0, isVisible = false }: { text: string, delay?: number, isVisible?: boolean }) {
  const [displayed, setDisplayed] = useState('');
  
  useEffect(() => {
    if (!isVisible) return; // No iniciar la animación hasta que sea visible
    
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i === text.length) clearInterval(interval);
      }, 40); // Velocidad de escritura
      
      return () => clearInterval(interval);
    }, delay);
    
    return () => clearTimeout(timeout);
  }, [text, delay, isVisible]);
  
  return <>{displayed}</>;
}

// Componente para el reproductor de video que siempre se reproduce automáticamente
function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Intentar reproducir el video automáticamente con diferentes estrategias
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    // Función que intentará reproducir el video con múltiples intentos
    const forceAutoplay = async () => {
      try {
        // Primer intento de reproducción
        await video.play();
        console.log('Reproducción automática exitosa');
      } catch (error) {
        console.log('Intentando reproducción automática con otra estrategia');
        
        // Programamos múltiples intentos de reproducción
        const playAttempts = [100, 500, 1000, 2000, 3000];
        
        playAttempts.forEach(timeout => {
          setTimeout(() => {
            video.play().catch(() => {
              // Silenciar errores para evitar spam en la consola
            });
          }, timeout);
        });
        
        // Agregar event listeners para interacciones del usuario
        const playOnInteraction = () => {
          video.play().catch(() => {});
          
          // Eliminar los event listeners después del primer intento
          ['touchstart', 'click', 'scroll'].forEach(event => {
            document.removeEventListener(event, playOnInteraction);
          });
        };
        
        ['touchstart', 'click', 'scroll'].forEach(event => {
          document.addEventListener(event, playOnInteraction, { once: true });
        });
      }
    };
    
    // Intentar reproducir cuando el componente se monte
    forceAutoplay();
    
    // Intentar reproducir cuando el video esté cargado
    video.addEventListener('loadeddata', forceAutoplay);
    
    // Intentar reproducir cuando cambie la visibilidad de la página
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        video.play().catch(() => {});
      }
    });
    
    // Limpiar event listeners
    return () => {
      video.removeEventListener('loadeddata', forceAutoplay);
    };
  }, []);
  
  return (
    <div className="relative">
      <video
        ref={videoRef}
        src="/images/uclive-video.mp4"
        loop
        muted
        playsInline
        autoPlay
        webkit-playsinline="true"
        x5-playsinline="true"
        x5-video-player-type="h5"
        x5-video-player-fullscreen="true"
        aria-label="Video promocional de UC LIVE"
        title="UC LIVE: Punto de Partida - Universidad Continental"
        className="relative z-10 object-contain w-full h-auto max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] transform-gpu hover:scale-[1.02] transition-all duration-700 rounded-lg mx-auto"
        style={{
          filter: "drop-shadow(0 0 15px rgba(139, 92, 246, 0.5))",
          transform: "perspective(1000px) rotateY(-5deg)",
        }}
      />
    </div>
  );
}

export default function HeroEvent() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, 0.1);
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = document.getElementById('hero-section')?.offsetHeight || 0
      setIsVisible(window.scrollY < heroHeight - 100)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <section ref={sectionRef} id="hero-section" className="relative min-h-[80vh] bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] overflow-hidden pt-24 pb-32">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none"></div>
      
      {/* Animated gradient orbs - only animate when in view */}
      <div className={`absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#b93afc]/30 to-[#2039a7]/30 rounded-full blur-3xl pointer-events-none ${isInView ? 'animate-pulse' : ''}`}></div>
      <div className={`absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#4ce4e0]/20 to-[#60299b]/20 rounded-full blur-3xl pointer-events-none ${isInView ? 'animate-pulse delay-1000' : ''}`}></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white/20 rounded-full ${isInView ? 'animate-pulse' : ''}`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 flex items-center justify-center min-h-[80vh]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-center w-full max-w-6xl mx-auto">
          {/* Left Content */}
          <div className="space-y-8 lg:col-span-5 lg:pr-6">
            {/* Badge */}
            <div className={`inline-flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-slate-800/80 to-gray-800/80 backdrop-blur-sm rounded-full border border-slate-700/50 shadow-2xl ${isInView ? 'animate-slide-right' : 'opacity-0'}`}>
              <div className="relative">
                <div className={`w-4 h-4 bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] rounded-full ${isInView ? 'animate-pulse' : ''}`}></div>
                <div className={`absolute inset-0 w-4 h-4 bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] rounded-full ${isInView ? 'animate-ping' : ''}`}></div>
              </div>
              <span className="md:text-base text-sm font-neue-plak-semibold text-gray-300">09 de octubre 2025 • Evento gratuito</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-brand-display text-5xl lg:text-6xl leading-none tracking-tight">
                <span className={`block bg-gradient-to-r from-[#4ce4e0] to-[#a7e2ff] bg-clip-text text-transparent ${isInView ? 'animate-slide-right' : 'opacity-0'}`}>
                  <TypedText text="Educación que" delay={300} isVisible={isInView} />
                </span>
                <span className={`block bg-gradient-to-r from-[#a7e2ff] via-[#b93afc] to-[#4ce4e0] bg-clip-text text-transparent font-bold ${isInView ? 'animate-slide-left' : 'opacity-0'}`}>
                  <TypedText text="conecta con el mundo" delay={800} isVisible={isInView} />
                </span>
              </h1>
              <div className={`w-32 h-2 bg-gradient-to-r from-[#2039a7] via-[#b93afc] to-[#4ce4e0] rounded-full ${isInView ? 'animate-expand-width' : 'opacity-0'}`}></div>
            </div>
            
            {/* Subtitle */}
            <p className={`text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl ${isInView ? 'animate-slide-right' : 'opacity-0'}`} style={{animationDelay: isInView ? '0.5s' : '0s'}}>
              En la Modalidad a Distancia UC, la educación no tiene límites. Aprende desde donde estés y abre puertas sin fronteras hacia un viaje transformador de libertad, crecimiento y proyección global.
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 pt-3 mt-3 mb-10 ${isInView ? 'animate-slide-right' : 'opacity-0'}`} style={{animationDelay: isInView ? '0.7s' : '0s'}}>
              <a
                href="#registro"
                className="group inline-flex items-center px-4 py-3 sm:px-6 sm:py-3 lg:px-8 lg:py-4 bg-gradient-to-r from-[#2039a7] to-[#60299b] text-white font-neue-plak-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 justify-center text-sm sm:text-base"
              >
                <span className="relative z-10 text-white">VIVE LA EXPERIENCIA AQUÍ</span>
                <svg className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Visual - Holographic 3D Image */}
          <div className="relative flex items-center justify-center lg:col-span-7">
            <div className={`relative group transform-gpu hover:rotate-1 transition-all duration-500 cursor-pointer w-full max-w-md mx-auto ${isInView ? 'animate-slide-left' : 'opacity-0'}`} style={{animationDelay: isInView ? '0.5s' : '0s'}}>
              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r from-[#2039a7] via-[#b93afc] to-[#4ce4e0] rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 pointer-events-none ${isInView ? 'animate-pulse' : ''}`}></div>
              
              {/* 3D effect wrapper */}
              <div className="relative transform-gpu transition-transform duration-700 ease-in-out hover:scale-105">
                <VideoPlayer />
                
                {/* Reflective surface */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-purple-600/30 to-transparent rounded-b-lg"></div>
                
                {/* Futuristic decorative elements */}
                <div className="absolute right-0 top-1/2 h-20 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                <div className="absolute left-0 top-1/3 h-12 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                
                {/* Interactive glow points */}
                <div className="absolute top-10 right-10 w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>
                <div className="absolute bottom-20 left-10 w-2 h-2 bg-pink-500 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Registration Button (appears when scrolling) */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isVisible ? 'translate-y-32 opacity-0' : 'translate-y-0 opacity-100'}`}>
        <a
          href="#registro"
          className="group inline-flex items-center px-4 py-3 sm:px-6 sm:py-3 lg:px-8 lg:py-4 bg-gradient-to-r from-[#2039a7] to-[#60299b] text-white font-neue-plak-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 justify-center text-sm sm:text-base"
        >
          <span className="relative z-10 text-white">VIVE LA EXPERIENCIA AQUÍ</span>
          <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
