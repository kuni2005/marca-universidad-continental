"use client";

export default function Benefits() {
  return (
  <section id="benefits" className="relative py-24 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-16 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-16 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      
  <div className="relative container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 text-emerald-400 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Beneficios
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Todo lo que <span className="text-emerald-400">ganas</span> con ConvAI
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Más que un chatbot, es tu equipo de ventas trabajando 24/7
            </p>
          </div>
          
          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
            
            {/* Beneficio 1 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-emerald-500/50 rounded-2xl p-4 md:p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 flex flex-col h-full">
              <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Integración instantánea
              </h3>
              <p className="text-slate-300 mb-4">
                Conecta tu WhatsApp y empieza a usar ConvAI en minutos, sin procesos complicados ni esperas técnicas.
              </p>
              <div className="text-emerald-400 text-sm font-medium pt-2 flex items-center mt-auto">
                ⚡ Listo para vender
              </div>
            </div>
            
            {/* Beneficio 2 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-blue-500/50 rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 flex flex-col h-full">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                Atención 24/7
              </h3>
              
              <p className="text-slate-300 mb-4">
                Sin contratar más personal. Tu IA trabaja fines de semana, feriados y madrugadas.
              </p>
              
              <div className="text-blue-400 text-sm font-medium pt-2 flex items-center mt-auto">
                💼 Ahorra hasta $2,000/mes
              </div>
            </div>
            
            {/* Beneficio 3 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-purple-500/50 rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 flex flex-col h-full">
              <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                Espacios Separados
              </h3>
              
              <p className="text-slate-300 mb-4">
                Cada negocio con su propia IA especializada. Sin mezclar información entre proyectos.
              </p>
              
              <div className="text-purple-400 text-sm font-medium pt-2 flex items-center mt-auto">
                🏢 Ilimitados espacios
              </div>
            </div>
            
            {/* Beneficio 4 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-orange-500/50 rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20 flex flex-col h-full">
              <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-5-13a9 9 0 110 18 9 9 0 010-18z" />
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                Súper Fácil de Usar
              </h3>
              
              <p className="text-slate-300 mb-4">
                Sin programar, sin complicaciones. Solo sube tus archivos y conecta WhatsApp.
              </p>
              
              <div className="text-orange-400 text-sm font-medium pt-2 flex items-center mt-auto">
                🚀 Lista en 5 minutos
              </div>
            </div>
            
          </div>
          
          {/* Stats Section */}
          {/* 
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-8 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                Los números hablan por sí solos
              </h3>
              <p className="text-slate-300">
                Resultados reales de nuestros usuarios
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">95%</div>
                <div className="text-white font-semibold mb-1">Menos tiempo respondiendo</div>
                <div className="text-slate-400 text-sm">Promedio de ahorro de tiempo</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">24/7</div>
                <div className="text-white font-semibold mb-1">Disponibilidad total</div>
                <div className="text-slate-400 text-sm">Sin horarios, sin descansos</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">3x</div>
                <div className="text-white font-semibold mb-1">Más clientes atendidos</div>
                <div className="text-slate-400 text-sm">Capacidad de respuesta</div>
              </div>
            </div>
          </div>
          */}
          
          {/* Comparison Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Antes */}
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Antes (Sin ConvAI)</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Responder manualmente cada mensaje</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Perder clientes por demoras</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Mezclar información de negocios</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Trabajar fines de semana</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Contratar más personal</span>
                </div>
              </div>
            </div>
            
            {/* Después */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Después (Con ConvAI)</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>IA responde automáticamente</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Capturar cada oportunidad</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Espacios organizados por negocio</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Descansar tranquilo</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Ahorrar en personal</span>
                </div>
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
