'use client'

import { Gift, Trophy, Star, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function PrizesSection() {
  return (
    <section id="premios" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left side - Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-neue-plak-semibold mb-6">
                <Trophy className="w-4 h-4" />
                Premio Especial
              </div>
              
              <h2 className="text-brand-display text-4xl md:text-5xl text-gray-900 dark:text-white mb-6">
                ¡Gana una{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Laptop + Tablet + Cuaderno!
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Kit completo con los dispositivos esenciales para tu éxito académico. Solo registrándote ya estás participando por estos increíbles premios.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Star className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-neue-plak-semibold">
                  <strong className="text-blue-600 dark:text-blue-400">Laptop</strong> - Para todas tus clases y proyectos
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-neue-plak-semibold">
                  <strong className="text-purple-600 dark:text-purple-400">Tablet</strong> - Perfecta para notas digitales y lectura
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Gift className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-neue-plak-semibold">
                  <strong className="text-green-600 dark:text-green-400">Cuaderno UC</strong> - Diseño exclusivo Universidad Continental
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a 
                href="#registro" 
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-neue-plak-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Participar Ahora
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                * Solo registrándote ya estás participando
              </p>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-30 animate-bounce"></div>
            
            {/* Main image container */}
            <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl border-2 border-gray-100 dark:border-gray-700 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:border-blue-200 dark:hover:border-blue-500/30">
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl -z-10"></div>
              
              {/* Prize badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-sm font-neue-plak-bold shadow-lg z-10">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Premio Especial
                </div>
              </div>
              
              {/* Image */}
              <div className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 rounded-2xl p-8 overflow-hidden min-h-[300px] flex items-center justify-center">
                <Image
                  src="/images/img-kit-premio.png"
                  alt="Kit Premio Universidad Continental"
                  width={500}
                  height={400}
                  className="w-full h-auto max-w-[350px] object-contain hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                  priority
                />
              </div>
              
              {/* Bottom text */}
              <div className="text-center mt-6">
                <h3 className="text-xl font-neue-plak-bold text-gray-900 dark:text-white mb-2">
                  Kit Tecnológico UC
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Laptop + Tablet + Cuaderno exclusivo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
