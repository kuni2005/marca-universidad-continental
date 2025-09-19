'use client'

import { Gift, Trophy, Star, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { useInView } from '@/lib/useInView'

export default function PrizesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, 0.3);
  return (
    <section ref={sectionRef} id="premios" className="py-12 sm:py-16 md:py-20 bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b]">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left side - Content */}
          <div className="space-y-8">
            <div>
              <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] text-white rounded-full text-xs sm:text-sm font-neue-plak-semibold mb-4 sm:mb-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                Premio Especial
              </div>
              
              <h2 className={`text-brand-display text-3xl sm:text-4xl md:text-5xl text-white mb-4 sm:mb-6 ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
                ¡Gana una{' '}
                <span className="bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] bg-clip-text text-transparent">
                  LAPTOP + TABLET + BECAS + KITS y más! 
                </span>
              </h2>
              
              <p className={`text-base sm:text-lg md:text-xl text-white/90 leading-relaxed animate-fade-in-up delay-200 ${isVisible ? '' : 'opacity-0'}`}>
                Kit completo con los dispositivos esenciales para tu éxito académico. Solo registrándote ya estás participando por estos increíbles premios.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className={`flex items-center gap-3 animate-fade-in-up delay-300 ${isVisible ? '' : 'opacity-0'}`}>
                <div className="w-8 h-8 bg-[#b93afc]/20 rounded-lg flex items-center justify-center">
                  <Star className="w-4 h-4 text-[#b93afc]" />
                </div>
                <span className="text-white font-neue-plak-semibold">
                  <strong className="text-[#b93afc]">Laptop</strong> - Para todas tus clases y proyectos
                </span>
              </div>
              
              <div className={`flex items-center gap-3 animate-fade-in-up delay-400 ${isVisible ? '' : 'opacity-0'}`}>
                <div className="w-8 h-8 bg-[#4ce4e0]/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#4ce4e0]" />
                </div>
                <span className="text-white font-neue-plak-semibold">
                  <strong className="text-[#4ce4e0]">Tablet</strong> - Perfecta para notas digitales y lectura
                </span>
              </div>
              
              <div className={`flex items-center gap-3 animate-fade-in-up delay-500 ${isVisible ? '' : 'opacity-0'}`}>
                <div className="w-8 h-8 bg-[#a7e2ff]/20 rounded-lg flex items-center justify-center">
                  <Gift className="w-4 h-4 text-[#a7e2ff]" />
                </div>
                <span className="text-white font-neue-plak-semibold">
                  <strong className="text-[#a7e2ff]">Kit UC</strong> - Diseño exclusivo Universidad Continental
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a 
                href="#registro" 
                className={`group inline-flex items-center px-4 py-3 sm:px-6 sm:py-3 lg:px-8 lg:py-4 bg-gradient-to-r from-[#2039a7] to-[#60299b] text-white font-neue-plak-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 justify-center text-sm sm:text-base animate-fade-in-up delay-600 ${isVisible ? '' : 'opacity-0'}`}
              >
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <span className="relative z-10 text-white">Participar Ahora</span>
                <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              
              <div className="mt-4">
                <h4 className="text-[#a7e2ff] font-neue-plak-semibold mb-2 text-sm">Términos y condiciones del sorteo</h4>
                <ul className="space-y-2">
                  <li className="flex gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-300">
                    <span className="text-[#b93afc] flex-shrink-0">*</span> 
                    <span>Solo registrándote ya estás participando</span>
                  </li>
                  <li className="flex gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-300">
                    <span className="text-[#b93afc] flex-shrink-0">*</span> 
                    <span>Cada artículo será sorteado en vivo y el ganador debe confirmar que está conectado en vivo escribiendo al celular presentado en la transmisión. En caso de no responder en el lapso de 5 minutos, se volverá a sortear el artículo.</span>
                  </li>
                  <li className="flex gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-300">
                    <span className="text-[#b93afc] flex-shrink-0">*</span> 
                    <span>El envío se dará solo a los participantes que se encuentran en Perú.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className={`relative mt-6 lg:mt-0 animate-fade-in-scale ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-r from-[#b93afc] to-[#a7e2ff] rounded-full opacity-30 animate-bounce"></div>
            
            <div className="relative bg-[#0f172a] rounded-3xl p-4 sm:p-6 shadow-2xl border border-[#2039a7]/30 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:border-[#b93afc]/30">
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#4ce4e0]/5 to-[#b93afc]/5 rounded-3xl blur-xl -z-10"></div>
              
              {/* Prize badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-[#4ce4e0] to-[#a7e2ff] text-[#0f172a] rounded-full text-sm font-neue-plak-bold shadow-lg z-10">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Premio Especial
                </div>
              </div>
              
              {/* Image */}
              <div className="relative bg-[#1e1b4b] rounded-2xl p-4 sm:p-6 md:p-8 overflow-hidden min-h-[280px] sm:min-h-[320px] md:min-h-[350px] flex items-center justify-center">
                <Image
                  src="/images/img-kit-premio.png"
                  alt="Kit Premio Universidad Continental"
                  width={650}
                  height={520}
                  className="w-full h-auto max-w-full sm:max-w-[400px] md:max-w-[450px] object-contain hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
