"use client";

export default function UseCases() {
  return (
  <section id="use-cases" className="relative py-16 md:py-24 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>
      
  <div className="relative container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 text-cyan-400 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              Casos de Uso
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Perfecto para <span className="text-cyan-400">cualquier negocio</span>
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Mira cómo otros emprendedores usan ConvAI para hacer crecer sus negocios
            </p>
          </div>
          
          {/* Use Cases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            
            {/* Caso 1: Tienda de Ropa */}
            <div className="group bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/50 rounded-2xl p-6 md:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 min-h-[340px] flex flex-col">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Tienda de Ropa
              </h3>
              
              <p className="text-purple-200 mb-6">
                Tu catálogo responde automáticamente sobre tallas, colores, precios y disponibilidad.
              </p>
              
              {/* Mini chat simulation */}
              <div className="bg-slate-800/50 rounded-xl p-4 space-y-3 mb-6 flex-grow">
                <div className="text-slate-400 text-xs text-center">Ejemplo real</div>
                <div className="bg-blue-500 text-white text-sm p-3 rounded-xl rounded-br-sm max-w-[80%]">
                  &quot;¿Tienen jeans azules en talla 32?&quot;
                </div>
                <div className="bg-slate-600 text-white text-sm p-3 rounded-xl rounded-bl-sm max-w-[85%] ml-auto">
                  &quot;¡Sí! Tenemos jeans azules Levi&apos;s en talla 32. Precio: $85.000. También disponible en negro. ¿Te muestro fotos?&quot;
                </div>
                <div className="text-xs text-emerald-400 flex items-center justify-center gap-1">
                  <span className="inline-block">⚡</span> Respondido en 2 segundos
                </div>
              </div>
              
              <ul className="list-disc list-inside pl-0 text-purple-300 text-base font-normal mt-8 mb-0">
                <li>Consultas de stock instantáneas</li>
                <li>Recomendaciones personalizadas</li>
                <li>Proceso de compra guiado</li>
              </ul>
            </div>
            
            {/* Caso 2: Clínica */}
            <div className="group bg-gradient-to-br from-teal-500/10 to-cyan-500/10 backdrop-blur-sm border border-teal-500/20 hover:border-teal-400/50 rounded-2xl p-6 md:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/20 min-h-[340px] flex flex-col">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Clínica Dental
              </h3>
              
              <p className="text-teal-200 mb-6">
                Información médica confiable, horarios, precios y agendamiento automático de citas.
              </p>
              
              {/* Mini chat simulation */}
              <div className="bg-slate-800/50 rounded-xl p-4 space-y-3 mb-6 flex-grow">
                <div className="text-slate-400 text-xs text-center">Ejemplo real</div>
                <div className="bg-blue-500 text-white text-sm p-3 rounded-xl rounded-br-sm max-w-[80%]">
                  &quot;¿Cuánto cuesta una limpieza dental?&quot;
                </div>
                <div className="bg-slate-600 text-white text-sm p-3 rounded-xl rounded-bl-sm max-w-[85%] ml-auto">
                  &quot;La limpieza dental cuesta $120.000. Incluye examen, limpieza profunda y fluorización. ¿Te agendo una cita? Tengo disponible mañana a las 3pm.&quot;
                </div>
                <div className="text-xs text-emerald-400 flex items-center justify-center gap-1">
                  <span className="inline-block">⚡</span> Información médica precisa
                </div>
              </div>
              
              <ul className="list-disc list-inside pl-0 text-teal-300 text-base font-normal mt-8 mb-0">
                <li>Agendamiento automático</li>
                <li>Información de tratamientos</li>
                <li>Recordatorios de citas</li>
              </ul>
            </div>
            
            {/* Caso 3: Restaurante */}
            <div className="group bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 hover:border-orange-400/50 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20 min-h-[340px] flex flex-col">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Restaurante
              </h3>
              
              <p className="text-orange-200 mb-6">
                Menú digital, reservas automáticas, recomendaciones y pedidos para llevar.
              </p>
              
              {/* Mini chat simulation */}
              <div className="bg-slate-800/50 rounded-xl p-4 space-y-3 mb-6 flex-grow">
                <div className="text-slate-400 text-xs text-center">Ejemplo real</div>
                <div className="bg-blue-500 text-white text-sm p-3 rounded-xl rounded-br-sm max-w-[80%]">
                  &quot;¿Qué recomiendan para almorzar?&quot;
                </div>
                <div className="bg-slate-600 text-white text-sm p-3 rounded-xl rounded-bl-sm max-w-[85%] ml-auto">
                  &quot;Te recomiendo nuestro Salmón a la plancha ($35.000) o la Pasta Alfredo ($28.000). ¿Para cuántas personas? ¿Mesa o domicilio?&quot;
                </div>
                <div className="text-xs text-emerald-400 flex items-center justify-center gap-1">
                  <span className="inline-block">⚡</span> Recomendaciones personalizadas
                </div>
              </div>
              
              <ul className="list-disc list-inside pl-0 text-orange-300 text-base font-normal mt-8 mb-0">
                <li>Menú interactivo completo</li>
                <li>Reservas y domicilios</li>
                <li>Sugerencias del chef</li>
              </ul>
            </div>
            
          </div>
          
          {/* Additional Use Cases */}
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Y muchos más casos de uso...
              </h3>
              <p className="text-slate-300">
                ConvAI se adapta a cualquier tipo de negocio
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500/30 transition-colors duration-300">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Inmobiliaria</h4>
                <p className="text-slate-400 text-sm">Info de propiedades, visitas, financiación</p>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-green-500/30 transition-colors duration-300">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Academia</h4>
                <p className="text-slate-400 text-sm">Cursos, horarios, inscripciones</p>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-500/30 transition-colors duration-300">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Eventos</h4>
                <p className="text-slate-400 text-sm">Reservas, cotizaciones, disponibilidad</p>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-yellow-500/30 transition-colors duration-300">
                  <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Servicios</h4>
                <p className="text-slate-400 text-sm">Plomería, electricidad, reparaciones</p>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
