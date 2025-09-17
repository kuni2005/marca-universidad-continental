'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, Calendar, Clock } from 'lucide-react'

export default function RegistroExitoso() {
  const router = useRouter()
  
  // Si no hay datos de registro en localStorage, redirigir a la página principal
  useEffect(() => {
    const registrationData = localStorage.getItem('registrationData')
    if (!registrationData) {
      router.push('/')
    }
    
    // Asegurar que estemos en modo oscuro (para mantener consistencia con el resto del sitio)
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }, [router])
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-purple-950">
      <div className="max-w-4xl mx-auto pt-20 pb-40 px-4 sm:px-6">
        {/* Encabezado */}
        <Link 
          href="/"
          className="inline-flex items-center mb-8 text-blue-300 hover:text-blue-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al inicio
        </Link>
        
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¡Registro completado con éxito!
            </h1>
            
            <p className="text-blue-100 max-w-2xl mb-8">
              Hemos recibido tu información correctamente. Te enviaremos un recordatorio
              previo al evento con todos los detalles para tu conexión.
            </p>
            
            <div className="w-full max-w-md bg-white/5 rounded-xl p-6 border border-white/10">
              <h2 className="text-xl text-blue-200 font-semibold mb-4">Detalles del evento</h2>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-white/10 p-2 rounded-lg mr-4">
                    <Calendar className="w-6 h-6 text-blue-300" />
                  </div>
                  <span className="text-white">Jueves 09 de octubre de 2025</span>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-white/10 p-2 rounded-lg mr-4">
                    <Clock className="w-6 h-6 text-purple-300" />
                  </div>
                  <span className="text-white">7:00 p.m.</span>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
              >
                Volver al sitio principal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
