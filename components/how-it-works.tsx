"use client";

export default function HowItWorks() {
  return (
  <section id="como-funciona" className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      
  <div className="relative container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 text-blue-400 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              Cómo Funciona
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              En solo <span className="text-blue-400">4 pasos</span> tu IA está lista
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Configura tu asistente inteligente en minutos, sin conocimiento técnico
            </p>
          </div>
          
          {/* Steps */}
          <div className="relative">
            {/* Línea conectora */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 transform -translate-x-1/2 hidden lg:block"></div>
            
            <div className="space-y-8 md:space-y-16">
              
              {/* Paso 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="lg:text-right space-y-6">
                  <div className="inline-flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                    <span className="text-blue-400 font-semibold">Crea tu cuenta</span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">
                    Regístrate en segundos
                  </h3>
                  
                  <p className="text-slate-300 text-lg">
                    Solo necesitas tu email. Sin tarjetas de crédito, sin complicaciones. Empieza gratis ahora mismo.
                  </p>
                  
                  <div className="flex lg:justify-end">
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>30 segundos</span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:pl-12">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <span className="text-white font-semibold">Crear Cuenta</span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-slate-700/50 rounded-lg p-3">
                          <input type="email" placeholder="tu@email.com" className="w-full bg-transparent text-white placeholder-slate-400 border-none outline-none" disabled />
                        </div>
                        <div className="bg-blue-500 text-white text-center py-3 rounded-lg font-semibold">
                          Comenzar Gratis
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Paso 2 */}
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2 space-y-6">
                  <div className="inline-flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-3">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                    <span className="text-purple-400 font-semibold">Crea un espacio de trabajo</span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">
                    Define tus negocios
                  </h3>
                  
                  <p className="text-slate-300 text-lg">
                    Crea espacios separados para cada negocio: tienda, clínica, restaurante. Cada uno tendrá su propia IA especializada.
                  </p>
                  
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>1 minuto por espacio</span>
                  </div>
                </div>
                
                <div className="lg:order-1 lg:pr-12">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        <span className="text-white font-semibold">Mis Espacios</span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                            <span className="text-white">Tienda de Ropa</span>
                          </div>
                          <span className="text-purple-400 text-sm">Activo</span>
                        </div>
                        
                        <div className="bg-teal-500/20 border border-teal-500/30 rounded-lg p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                            <span className="text-white">Clínica Dental</span>
                          </div>
                          <span className="text-teal-400 text-sm">Configurando</span>
                        </div>
                        
                        <div className="border-2 border-dashed border-slate-600 rounded-lg p-4 text-center text-slate-400">
                          + Agregar nuevo espacio
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Paso 3 */}
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 rounded-full px-6 py-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                    <span className="text-orange-400 font-semibold">Sube tus datos</span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">
                    Entrena tu IA
                  </h3>
                  
                  <p className="text-slate-300 text-lg">
                    Sube tu catálogo, precios, horarios, FAQs. La IA aprende todo sobre tu negocio para responder como un experto.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>PDFs, Excel, Word</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Imágenes</span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:pl-12">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                        </div>
                        <span className="text-white font-semibold">Subir Archivos</span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-white text-sm">catalogo_productos.xlsx</span>
                          </div>
                          <span className="text-emerald-400 text-xs">Procesado</span>
                        </div>
                        
                        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-white text-sm">precios_actuales.pdf</span>
                          </div>
                          <span className="text-yellow-400 text-xs">Procesando...</span>
                        </div>
                        
                        <div className="border-2 border-dashed border-slate-600 rounded-lg p-4 text-center text-slate-400">
                          <svg className="w-8 h-8 mx-auto mb-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          Arrastra archivos aquí
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Paso 4 */}
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2 space-y-6">
                  <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">4</div>
                    <span className="text-emerald-400 font-semibold">Conecta WhatsApp</span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">
                    ¡Ya está! Tu IA atiende 24/7
                  </h3>
                  
                  <p className="text-slate-300 text-lg">
                    Conecta tu WhatsApp Business y deja que la IA maneje todas las consultas automáticamente.
                  </p>
                  
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-emerald-400 font-medium">Sin código. Solo escanear QR.</span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:order-1 lg:pr-12">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785"/>
                          </svg>
                        </div>
                        <span className="text-white font-semibold">Conectar WhatsApp</span>
                      </div>
                      
                      <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                        <div className="w-32 h-32 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center shadow-xl">
                          <svg fill="#000000" width="120px" height="120px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{maxWidth: '90%', maxHeight: '90%'}}>
                            <path d="M5.21428571,4 C4.54365423,4 4,4.54365423 4,5.21428571 L4,6.78571429 C4,7.45634577 4.54365423,8 5.21428571,8 L6.78571429,8 C7.45634577,8 8,7.45634577 8,6.78571429 L8,5.21428571 C8,4.54365423 7.45634577,4 6.78571429,4 L5.21428571,4 Z M5.21428571,3 L6.78571429,3 C8.00863052,3 9,3.99136948 9,5.21428571 L9,6.78571429 C9,8.00863052 8.00863052,9 6.78571429,9 L5.21428571,9 C3.99136948,9 3,8.00863052 3,6.78571429 L3,5.21428571 C3,3.99136948 3.99136948,3 5.21428571,3 Z M5.21428571,15 L6.78571429,15 C8.00863052,15 9,15.9913695 9,17.2142857 L9,18.7857143 C9,20.0086305 8.00863052,21 6.78571429,21 L5.21428571,21 C3.99136948,21 3,20.0086305 3,18.7857143 L3,17.2142857 C3,15.9913695 3.99136948,15 5.21428571,15 Z M5.21428571,16 C4.54365423,16 4,16.5436542 4,17.2142857 L4,18.7857143 C4,19.4563458 4.54365423,20 5.21428571,20 L6.78571429,20 C7.45634577,20 8,19.4563458 8,18.7857143 L8,17.2142857 C8,16.5436542 7.45634577,16 6.78571429,16 L5.21428571,16 Z M17.2142857,3 L18.7857143,3 C20.0086305,3 21,3.99136948 21,5.21428571 L21,6.78571429 C21,8.00863052 20.0086305,9 18.7857143,9 L17.2142857,9 C15.9913695,9 15,8.00863052 15,6.78571429 L15,5.21428571 C15,3.99136948 15.9913695,3 17.2142857,3 Z M17.2142857,4 C16.5436542,4 16,4.54365423 16,5.21428571 L16,6.78571429 C16,7.45634577 16.5436542,8 17.2142857,8 L18.7857143,8 C19.4563458,8 20,7.45634577 20,6.78571429 L20,5.21428571 C20,4.54365423 19.4563458,4 18.7857143,4 L17.2142857,4 Z M13,20 L13,19.5 C13,19.2238576 13.2238576,19 13.5,19 C13.7761424,19 14,19.2238576 14,19.5 L14,20 L14.5,20 C14.7761424,20 15,20.2238576 15,20.5 C15,20.7761424 14.7761424,21 14.5,21 L12.5,21 C12.2238576,21 12,20.7761424 12,20.5 C12,20.2238576 12.2238576,20 12.5,20 L13,20 Z M13,11 L14,11 L14,10.5 C14,10.2238576 14.2238576,10 14.5,10 C14.7761424,10 15,10.2238576 15,10.5 L15,11.5 C15,11.7761424 14.7761424,12 14.5,12 L11.5,12 C11.2238576,12 11,11.7761424 11,11.5 C11,11.2238576 11.2238576,11 11.5,11 L12,11 L12,10 L11.5,10 C11.2238576,10 11,9.77614237 11,9.5 C11,9.22385763 11.2238576,9 11.5,9 L12.5,9 C12.7761424,9 13,9.22385763 13,9.5 L13,11 L13,11 Z M19,12 L19,12.5 C19,12.7761424 18.7761424,13 18.5,13 C18.2238576,13 18,12.7761424 18,12.5 L18,10.5 C18,10.2238576 18.2238576,10 18.5,10 C18.7761424,10 19,10.2238576 19,10.5 L19,11 L20,11 L20,10.5 C20,10.2238576 20.2238576,10 20.5,10 C20.7761424,10 21,10.2238576 21,10.5 L21,11.5 C21,11.7761424 20.7761424,12 20.5,12 L19,12 Z M13,14 L11.5,14 C11.2238576,14 11,13.7761424 11,13.5 C11,13.2238576 11.2238576,13 11.5,13 L13.5,13 C13.7761424,13 14,13.2238576 14,13.5 L14,15.5 C14,15.7761424 13.7761424,16 13.5,16 L10.5,16 C10.2238576,16 10,15.7761424 10,15.5 C10,15.2238576 10.2238576,15 10.5,15 L13,15 L13,14 L13,14 Z M5.5,5 L6.5,5 C6.77614237,5 7,5.22385763 7,5.5 L7,6.5 C7,6.77614237 6.77614237,7 6.5,7 L5.5,7 C5.22385763,7 5,6.77614237 5,6.5 L5,5.5 C5,5.22385763 5.22385763,5 5.5,5 Z M5.5,17 L6.5,17 C6.77614237,17 7,17.2238576 7,17.5 L7,18.5 C7,18.7761424 6.77614237,19 6.5,19 L5.5,19 C5.22385763,19 5,18.7761424 5,18.5 L5,17.5 C5,17.2238576 5.2238576,17 5.5,17 Z M17.5,5 L18.5,5 C18.7761424,5 19,5.22385763 19,5.5 L19,6.5 C19,6.77614237 18.7761424,7 18.5,7 L17.5,7 C17.2238576,7 17,6.77614237 17,6.5 L17,5.5 C17,5.22385763 17.2238576,5 17.5,5 Z M13,5 L13,4 L11,4 L11,5.5 C11,5.77614237 10.7761424,6 10.5,6 C10.2238576,6 10,5.77614237 10,5.5 L10,3.5 C10,3.22385763 10.2238576,3 10.5,3 L13.5,3 C13.7761424,3 14,3.22385763 14,3.5 L14,5.5 C14,5.77614237 13.7761424,6 13.5,6 L12.5,6 C12.2238576,6 12,5.77614237 12,5.5 C12,5.22385763 12.2238576,5 12.5,5 L13,5 Z M10.5,8 C10.2238576,8 10,7.77614237 10,7.5 C10,7.22385763 10.2238576,7 10.5,7 L13.5,7 C13.7761424,7 14,7.22385763 14,7.5 C14,7.77614237 13.7761424,8 13.5,8 L10.5,8 Z M11,18 L11,20.5 C11,20.7761424 10.7761424,21 10.5,21 C10.2238576,21 10,20.7761424 10,20.5 L10,17.5 C10,17.2238576 10.2238576,17 10.5,17 L13.5,17 C13.7761424,17 14,17.2238576 14,17.5 C14,17.7761424 13.7761424,18 13.5,18 L11,18 Z M9,12 L9.5,12 C9.77614237,12 10,12.2238576 10,12.5 L10,13.5 C10,13.7761424 9.77614237,14 9.5,14 C9.22385763,14 9,13.7761424 9,13.5 L9,13 L8.5,13 C8.22385763,13 8,12.7761424 8,12.5 L8,10.5 C8,10.2238576 8.22385763,10 8.5,10 L9.5,10 C9.77614237,10 10,10.2238576 10,10.5 C10,10.7761424 9.77614237,11 9.5,11 L9,11 L9,12 Z M6,11 L5.5,11 C5.22385763,11 5,10.7761424 5,10.5 C5,10.2238576 5.22385763,10 5.5,10 L6.5,10 C6.77614237,10 7,10.2238576 7,10.5 L7,13.5 C7,13.7761424 6.77614237,14 6.5,14 C6.22385763,14 6,13.7761424 6,13.5 L6,11 Z M16,10.5 C16,10.2238576 16.2238576,10 16.5,10 C16.7761424,10 17,10.2238576 17,10.5 L17,12.5 C17,12.7761424 16.7761424,13 16.5,13 C16.2238576,13 16,12.7761424 16,12.5 L16,10.5 Z M20,14 L20,13.5 C20,13.2238576 20.2238576,13 20.5,13 C20.7761424,13 21,13.2238576 21,13.5 L21,14.5 C21,14.7761424 20.7761424,15 20.5,15 L17.5,15 C17.2238576,15 17,14.7761424 17,14.5 C17,14.2238576 17.2238576,14 17.5,14 L20,14 Z M16,16 L18.5,16 C18.7761424,16 19,16.2238576 19,16.5 C19,16.7761424 18.7761424,17 18.5,17 L15.5,17 C15.2238576,17 15,16.7761424 15,16.5 L15,14.5 C15,14.2238576 15.2238576,14 15.5,14 C15.7761424,14 16,14.2238576 16,14.5 L16,16 Z M20,20 L20,16.5 C20,16.2238576 20.2238576,16 20.5,16 C20.7761424,16 21,16.2238576 21,16.5 L21,20.5 C21,20.7761424 20.7761424,21 20.5,21 L16.5,21 C16.2238576,21 16,20.7761424 16,20.5 C16,20.2238576 16.2238576,20 16.5,20 L20,20 Z M15.5,19 C15.2238576,19 15,18.7761424 15,18.5 C15,18.2238576 15.2238576,18 15.5,18 L18.5,18 C18.7761424,18 19,18.2238576 19,18.5 C19,18.7761424 18.7761424,19 18.5,19 L15.5,19 Z M4,13 L4.5,13 C4.77614237,13 5,13.2238576 5,13.5 C5,13.7761424 4.77614237,14 4.5,14 L3.5,14 C3.22385763,14 3,13.7761424 3,13.5 L3,10.5 C3,10.2238576 3.22385763,10 3.5,10 C3.77614237,10 4,10.2238576 4,10.5 L4,13 Z"/>
                          </svg>
                        </div>
                        <p className="text-slate-300 text-sm">Escanea el código QR desde WhatsApp Business</p>
                      </div>
                      
                      <div className="flex items-center justify-center gap-2 text-emerald-400 text-sm font-medium">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span>Conectando automáticamente...</span>
                      </div>
                    </div>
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
