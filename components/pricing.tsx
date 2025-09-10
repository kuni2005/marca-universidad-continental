"use client";

export default function Pricing() {
  return (
  <section id="pricing" className="relative py-16 md:py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-16 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-16 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>
      
  <div className="relative container mx-auto px-4 sm:px-8 lg:px-12">
  <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 text-blue-400 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              Acceso Anticipado
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Únete a la <span className="text-blue-400">lista de espera</span>
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Sé de los primeros en acceder a ConvAI con condiciones especiales para early adopters
            </p>
          </div>
          
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <div className="flex flex-col justify-between relative bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm border-2 border-blue-500/20 rounded-3xl p-6 md:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div>
                <div className="text-center mb-8 pt-4">
                  <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                  <p className="text-slate-300 text-sm">Para emprendedores y pequeños negocios</p>
                </div>
                <div className="text-center mb-8">
                  <span className="text-4xl font-bold text-white">$29.000<span className="text-base text-slate-400">/mes</span></span>
                  <div className="text-slate-400 text-sm mt-2">Hasta 2,000 mensajes/mes</div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">1 espacio de trabajo</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">IA entrenada con tus datos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Conexión WhatsApp Business</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Soporte estándar</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Configuración asistida básica</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-blue-500 text-white py-3 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg mt-auto">Comenzar</button>
            </div>
            {/* Pro */}
            <div className="flex flex-col justify-between relative bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm border-2 border-blue-500/30 rounded-3xl p-6 md:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-2 rounded-full text-sm font-bold">🔥 Más popular</div>
              </div>
              <div>
                <div className="text-center mb-8 pt-4">
                  <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                  <p className="text-slate-300 text-sm">Para equipos y negocios en crecimiento</p>
                </div>
                <div className="text-center mb-8">
                  <span className="text-4xl font-bold text-white">$49.000<span className="text-base text-slate-400">/mes</span></span>
                  <div className="text-slate-400 text-sm mt-2">Hasta 10,000 mensajes/mes</div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Espacios de trabajo ilimitados</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">IA entrenada con tus datos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Conexión WhatsApp Business</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Soporte prioritario 24/7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Configuración asistida gratuita</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Integraciones avanzadas</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg mt-auto">Probar Pro</button>
            </div>
            {/* Enterprise */}
            <div className="flex flex-col justify-between relative bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm border-2 border-emerald-500/30 rounded-3xl p-6 md:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-bold">💼 Empresas</div>
              </div>
              <div>
                <div className="text-center mb-8 pt-4">
                  <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                  <p className="text-slate-300 text-sm">Para empresas y grandes equipos</p>
                </div>
                <div className="text-center mb-8">
                  <span className="text-4xl font-bold text-white">$99.000<span className="text-base text-slate-400">/mes</span></span>
                  <div className="text-slate-400 text-sm mt-2">Hasta 30,000 mensajes/mes</div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Espacios de trabajo ilimitados</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">IA personalizada y entrenada con tus datos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Conexión WhatsApp y otros canales</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Soporte dedicado y SLA empresarial</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Onboarding personalizado</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Integraciones y API privada</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-300">Reportes y analíticas avanzadas</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg mt-auto">Contactar ventas</button>
            </div>
          </div>
          
          {/* FAQ Section */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-white text-center mb-12">
              Preguntas frecuentes
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <h4 className="text-white font-semibold mb-3">
                  ¿Cuándo estará disponible la versión completa?
                </h4>
                <p className="text-slate-300 text-sm">
                  Estimamos lanzar la versión completa en Q1 2026. Los usuarios de la lista de espera tendrán acceso prioritario.
                </p>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <h4 className="text-white font-semibold mb-3">
                  ¿Qué incluye la configuración asistida?
                </h4>
                <p className="text-slate-300 text-sm">
                  Nuestro equipo te ayuda a configurar tu primera IA, subir tus datos y conectar WhatsApp sin costo adicional.
                </p>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <h4 className="text-white font-semibold mb-3">
                  ¿Puedo cancelar en cualquier momento?
                </h4>
                <p className="text-slate-300 text-sm">
                  Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones ni costos ocultos.
                </p>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <h4 className="text-white font-semibold mb-3">
                  ¿Hay límite de mensajes?
                </h4>
                <p className="text-slate-300 text-sm">
                  Durante el período de prueba no hay límites. En la versión de pago tendrás hasta 10,000 mensajes/mes incluidos.
                </p>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
