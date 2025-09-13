'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, Mail, School, BookOpen, ArrowRight } from 'lucide-react'

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    career: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simular envío de formulario
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setIsSubmitting(false)
      setSubmitted(true)
      
      // Reset después de mostrar mensaje de éxito
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          institution: '',
          career: ''
        })
        setSubmitted(false)
      }, 5000)
    }, 1500)
  }
  
  // Lista de carreras disponibles
  const careers = [
    "Selecciona una carrera de interés",
    "Administración",
    "Arquitectura",
    "Ciencias de la Computación",
    "Comunicación",
    "Contabilidad",
    "Derecho",
    "Diseño Gráfico",
    "Economía",
    "Enfermería",
    "Ingeniería Civil",
    "Ingeniería de Sistemas",
    "Ingeniería Industrial",
    "Marketing",
    "Medicina",
    "Psicología",
    "Otra"
  ]

  return (
    <section id="registro" className="relative py-24 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      {/* Light beams */}
      <div className="absolute top-0 -right-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 -left-40 w-80 h-80 bg-pink-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content - Text */}
          <div className="text-white">
            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Tu futuro{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-200 to-pink-200">
                comienza con un clic
              </span>
            </h2>
            
            <p className="text-xl text-blue-100/90 mb-8">
              Regístrate ahora y asegura tu lugar en este evento único que te ayudará a encontrar tu camino profesional.
            </p>
            
            {/* Event details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="bg-white/10 p-2 rounded-lg mr-4">
                  <Calendar className="w-6 h-6 text-blue-300" />
                </div>
                <span>Sábado 21 de septiembre de 2025</span>
              </div>
              <div className="flex items-center">
                <div className="bg-white/10 p-2 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-purple-300" />
                </div>
                <span>10:00 a.m. – 5:00 p.m.</span>
              </div>
            </div>
            
            {/* Urgency message */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center">
              <div className="mr-4 p-2 bg-white/10 rounded-full">
                <svg className="w-6 h-6 text-pink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="font-medium">
                ¡Cupos limitados! Inscríbete antes del 15 de septiembre
              </p>
            </div>
          </div>
          
          {/* Right content - Form */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-xl shadow-blue-900/20">
            {submitted ? (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">¡Registro exitoso!</h3>
                <p className="text-blue-100 mb-6">
                  Te hemos enviado un correo de confirmación con todos los detalles. ¡Te esperamos en UC LIVE!
                </p>
                <Button
                  className="bg-white/20 hover:bg-white/30 text-white"
                  onClick={() => setSubmitted(false)}
                >
                  Volver al formulario
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Inscríbete ahora</h3>
                
                {/* Name field */}
                <div>
                  <label className="flex items-center text-blue-100 mb-2 text-sm">
                    <User className="w-4 h-4 mr-2" />
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Ingresa tu nombre y apellido"
                  />
                </div>
                
                {/* Email field */}
                <div>
                  <label className="flex items-center text-blue-100 mb-2 text-sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="nombre@ejemplo.com"
                  />
                </div>
                
                {/* Institution field */}
                <div>
                  <label className="flex items-center text-blue-100 mb-2 text-sm">
                    <School className="w-4 h-4 mr-2" />
                    Colegio / Universidad
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Nombre de tu institución"
                  />
                </div>
                
                {/* Career field */}
                <div>
                  <label className="flex items-center text-blue-100 mb-2 text-sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Carrera de interés
                  </label>
                  <select
                    name="career"
                    value={formData.career}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    {careers.map((career, index) => (
                      <option 
                        key={index} 
                        value={career === "Selecciona una carrera de interés" ? "" : career}
                        disabled={index === 0}
                        className="bg-gray-800 text-white"
                      >
                        {career}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-6 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 hover:from-blue-700 hover:via-purple-600 hover:to-pink-600 text-white text-lg font-bold rounded-xl shadow-lg shadow-blue-900/30 relative overflow-hidden group animate-glow"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Procesando...
                    </div>
                  ) : (
                    <span className="flex items-center justify-center">
                      Inscribirme
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                  
                  {/* Sheen effect */}
                  <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></span>
                </Button>
                
                {/* Privacy notice */}
                <p className="text-sm text-blue-200/70 text-center">
                  Al inscribirte aceptas nuestra{' '}
                  <a href="#" className="text-blue-300 hover:text-blue-100 underline">
                    política de privacidad
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
