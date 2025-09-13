'use client'

import { Gift, Award, Ticket, Zap } from 'lucide-react'

export default function PrizesSection() {
  const prizes = [
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Gift Cards",
      description: "Tarjetas de regalo para tus tiendas favoritas"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Accesorios Tecnológicos",
      description: "Auriculares, smartwatches y más"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Kits Universitarios",
      description: "Todo lo necesario para tu inicio académico"
    },
    {
      icon: <Ticket className="w-8 h-8" />,
      title: "Entradas Exclusivas",
      description: "Acceso a eventos especiales y workshops"
    }
  ]

  return (
    <section id="sorteos" className="relative py-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
        {/* Animated grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        
        {/* Light beams */}
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-30 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-pink-500 rounded-full opacity-30 blur-3xl animate-pulse delay-700"></div>
        
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 text-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm mb-6">
            <Gift className="w-8 h-8 text-pink-300" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-pink-200 to-purple-200">
            ¡Participa y gana!
          </h2>
          
          <p className="text-xl text-blue-100/90 mb-8">
            Solo por registrarte ya estás participando. Quédate conectado y prepárate para ganar increíbles premios.
          </p>
          
          {/* Glowing line */}
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full mx-auto animate-pulse"></div>
        </div>
        
        {/* Prizes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {prizes.map((prize, index) => (
            <div 
              key={index} 
              className="relative group bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 overflow-hidden hover:bg-white/20 transition-colors duration-300"
            >
              {/* Background glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500 rounded-xl"></div>
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="bg-white/10 rounded-full p-4 mb-4">
                  {prize.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  {prize.title}
                </h3>
                <p className="text-blue-100/70">
                  {prize.description}
                </p>
              </div>
              
              {/* Corner sparkle */}
              <div className="absolute top-3 right-3 w-1 h-1 bg-white rounded-full group-hover:animate-ping"></div>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <div className="mt-16 text-center">
          <button className="group relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl border border-white/20 font-bold text-lg transition-all duration-300 transform hover:scale-105 overflow-hidden">
            <span className="relative z-10">Regístrate para participar</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-50 transition-opacity"></div>
          </button>
        </div>
      </div>
    </section>
  )
}
