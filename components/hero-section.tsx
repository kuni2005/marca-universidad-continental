export default function HeroSection() {
  return (
  <section id="inicio" className="relative min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 flex items-center min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8 lg:pr-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-slate-800/80 to-gray-800/80 backdrop-blur-sm rounded-full border border-slate-700/50 shadow-2xl mt-8">
              <div className="relative">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-ping"></div>
              </div>
              <span className="text-sm font-medium text-gray-300">IA + WhatsApp Business API</span>
            </div>
            
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tight">
                <span className="block text-gray-100">Tu IA</span>
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Responde
                </span>
                <span className="block text-gray-300 text-4xl lg:text-5xl xl:text-6xl font-bold">
                  en WhatsApp
                </span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"></div>
            </div>
            
            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-gray-400 leading-relaxed max-w-xl">
              <span className="text-white font-semibold">Espacios de Trabajo inteligentes</span> que entienden el contexto. 
              Sube tu información, conecta WhatsApp y deja que la IA atienda con precisión.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40">
                <span className="relative z-10">Empieza ahora</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              </button>
            </div>
          </div>

          {/* Right Visual - Spectacular SaaS Dashboard Mockup */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-2xl">
              {/* Main dashboard container */}
              <div className="relative bg-gradient-to-br from-slate-800/90 to-gray-900/90 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden">
                {/* Dashboard header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.711.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-300">Dashboard</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-6 space-y-6">
                  {/* Workspace cards - SIMPLIFICADAS */}
              {/* Workspace cards con nuevo estilo */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 hover:from-purple-600/30 hover:to-purple-800/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-purple-200 text-sm font-medium">Tienda Online</span>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">1,247</div>
                  <div className="text-purple-300 text-sm">Mensajes procesados hoy</div>
                </div>
                <div className="bg-gradient-to-br from-teal-600/20 to-cyan-800/20 backdrop-blur-sm border border-teal-500/30 rounded-2xl p-6 hover:from-teal-600/30 hover:to-cyan-800/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-teal-200 text-sm font-medium">Clínica</span>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">856</div>
                  <div className="text-teal-300 text-sm">Consultas atendidas</div>
                </div>
              </div>                  {/* Chat simulation */}
                  <div className="bg-slate-800/50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm max-w-xs">
                        ¿Tienes disponible la camisa azul en talla M?
                      </div>
                    </div>
                    <div className="flex">
                      <div className="bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-sm max-w-xs">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                          <span className="text-xs text-purple-400">IA respondiendo...</span>
                        </div>
                        ¡Sí! Tenemos la camisa azul Oxford en talla M disponible. Precio: $45.000. ¿Te gustaría que te reserve una?
                      </div>
                    </div>
                  </div>

                  {/* Activity indicators */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-300">IA activa en 2 espacios</span>
                    </div>
                    <div className="text-xs text-gray-400">Tiempo real</div>
                  </div>
                </div>
              </div>

              {/* Floating elements around dashboard */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full blur-xl opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full blur-xl opacity-60 animate-pulse delay-1000"></div>
              
              {/* Notificación más elegante tipo tooltip */}
              <div className="absolute top-[160px] right-[-10px] bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs px-3 py-2 rounded-lg font-medium shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  <span>2 pendientes</span>
                </div>
                <div className="absolute left-3 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/10"></div>
              </div>
              
              <div className="absolute bottom-20 left-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
                En línea
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
