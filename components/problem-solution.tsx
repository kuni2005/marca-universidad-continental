"use client";

export default function ProblemSolution() {
  return (
  <section id="problema" className="relative py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>
      
  <div className="relative container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Problema */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-24">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 text-red-400 text-sm font-medium">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                El Problema
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                ¿Te pierdes <span className="text-red-400">clientes</span> por responder tarde?
              </h2>
              
              <div className="space-y-4 text-slate-300 text-lg">
                <p>Cada minuto que tardas en responder WhatsApp es un cliente potencial que se va con la competencia.</p>
                <p>Gestionar múltiples negocios desde el mismo número es un caos total.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span>Respuestas lentas</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span>Clientes perdidos</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span>Información mezclada</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span>Sin horarios libres</span>
                </div>
              </div>
            </div>
            
            {/* Visual del problema */}
            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-700">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785"/>
                    </svg>
                  </div>
                  <span className="text-white font-medium">WhatsApp Business</span>
                  <div className="ml-auto w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-slate-700/50 rounded-lg p-3 text-slate-300 text-sm">
                    &quot;¿Tienen la camisa azul en talla M?&quot;
                    <div className="text-xs text-slate-500 mt-1">Hace 15 min • No leído</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3 text-slate-300 text-sm">
                    &quot;¿A qué hora abren mañana?&quot;
                    <div className="text-xs text-slate-500 mt-1">Hace 22 min • No leído</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3 text-slate-300 text-sm">
                    &quot;¿Cuánto cuesta la consulta?&quot;
                    <div className="text-xs text-slate-500 mt-1">Hace 1 hora • No leído</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-red-400 text-sm font-medium pt-4">
                  <div className="w-5 h-5 animate-spin rounded-full border-2 border-red-400 border-t-transparent"></div>
                  <span>Esperando respuesta...</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Flecha de transición */}
          <div className="flex justify-center mb-16">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-emerald-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
          
          {/* Solución */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual de la solución */}
            <div className="lg:order-2">
              <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
                <div className="flex items-center gap-3 pb-4 border-b border-emerald-500/20">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">Panel de Control ConvAI</span>
                  <div className="ml-auto flex gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mt-4 mb-4">
                  <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-3 text-center">
                    <div className="text-purple-300 text-xs mb-1">Tienda</div>
                    <div className="text-white font-bold">IA personalizada</div>
                  </div>
                  <div className="bg-teal-500/20 border border-teal-500/30 rounded-lg p-3 text-center">
                    <div className="text-teal-300 text-xs mb-1">Clínica</div>
                    <div className="text-white font-bold">IA dedicada</div>
                  </div>
                </div>
                
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-emerald-300 text-sm font-medium">Respuesta inteligente</span>
                  </div>
                  <div className="text-white text-sm">
                    &quot;¡Hola! La IA de ConvAI ya identificó tu consulta y te responde con la información exacta que necesitas.&quot;
                  </div>
                  <div className="text-emerald-400 text-xs mt-1">Sin esperas, sin confusiones</div>
                </div>
              </div>
            </div>
            
            <div className="lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 text-emerald-400 text-sm font-medium">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                La Solución
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                <span className="text-emerald-400">ConvAI</span> gestiona tus mensajes y clientes sin esfuerzo
              </h2>
              
              <div className="space-y-4 text-slate-300 text-lg">
                <p>Automatiza la atención en WhatsApp y mantén cada negocio organizado, con respuestas precisas y personalizadas.</p>
                <p>Olvídate de perder clientes por falta de tiempo o confusión: cada espacio tiene su propia IA dedicada.</p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Espacios Separados</h4>
                    <p className="text-slate-400 text-sm">Cada negocio con su propia IA y catálogo</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Respuestas Instantáneas</h4>
                    <p className="text-slate-400 text-sm">IA entrenada con tu información específica</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
