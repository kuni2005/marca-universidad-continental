'use client'

import { useState, useEffect, useRef } from 'react'
import { useInView } from '@/lib/useInView'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, Mail, School, BookOpen, ArrowRight, Phone, MapPin, CheckSquare } from 'lucide-react'
import PrivacyPolicyModal from './privacy-policy-modal'

// Add reCAPTCHA typings to the Window interface
declare global {
  interface Window {
    onRecaptchaSuccess?: (token: string) => void;
    grecaptcha?: {
      getResponse: () => string;
      reset: () => void;
    };
  }
}

export default function RegistrationForm() {
  const router = useRouter()
  
  const [formData, setFormData] = useState({
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    email: '',
    celular: '',
    dni: '',
    carrera: '',
    ciudad: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [privacyPolicyAccepted, setPrivacyPolicyAccepted] = useState(false)
  const [isPrivacyPolicyModalOpen, setIsPrivacyPolicyModalOpen] = useState(false)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const recaptchaRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, 0.3);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    // Validación especial para el campo de celular - solo permitir dígitos y máximo 9
    if (name === 'celular') {
      const numericValue = value.replace(/\D/g, ''); // Eliminar cualquier carácter que no sea dígito
      
      // Limitar a 9 dígitos
      const truncatedValue = numericValue.slice(0, 9);
      
      setFormData(prev => ({ ...prev, [name]: truncatedValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }
  
  // 1️⃣ Cargar el script de reCAPTCHA
useEffect(() => {
  if (!document.querySelector('#recaptcha-script')) {
    const script = document.createElement('script');
    script.id = 'recaptcha-script';
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }
}, []);

  // Function to handle reCAPTCHA success callback
  // This will be called when reCAPTCHA is completed successfully
  useEffect(() => {
    // Add the callback to the window object so reCAPTCHA can access it
    window.onRecaptchaSuccess = (token: string) => {
      setRecaptchaToken(token);
      console.log('reCAPTCHA verified:', token);
    };
    
    // Clean up
    return () => {
      // @ts-ignore
      window.onRecaptchaSuccess = undefined;
    };
  }, []);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check if reCAPTCHA is completed
    // @ts-ignore
    const recaptchaResponse = window.grecaptcha?.getResponse();
    
    if (!recaptchaResponse) {
      alert('Por favor, complete el captcha para continuar.');
      return;
    }
    
    setIsSubmitting(true)
    
    try {
      // Preparar los datos para la API
      const apiData = {
        nombre: formData.nombre,
        apellido_paterno: formData.apellido_paterno,
        apellido_materno: formData.apellido_materno,
        email: formData.email,
        celular: formData.celular,
        dni: formData.dni,
        carrera: formData.carrera,
        ciudad: formData.ciudad,
        recaptchaToken: recaptchaResponse
      }

      // 🔍 LOG 1: Mostrar datos que se van a enviar
      console.log('📤 DATOS A ENVIAR A LA API:', apiData)
      // console.log('🔗 USANDO PROXY INTERNO:', '/api/send-lead')

      const response = await fetch('/api/send-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(apiData)
      })

      // 🔍 LOG 2: Mostrar respuesta del proxy
      console.log('📥 RESPUESTA DEL PROXY:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok
      })

      // 🔍 LOG 3: Mostrar contenido de la respuesta
      const responseData = await response.json()
      console.log('📄 CONTENIDO DE LA RESPUESTA:', responseData)

      if (response.ok && responseData.success) {
        console.log('✅ ÉXITO: Lead enviado correctamente al CRM')
        
        // Guardar datos en localStorage para la página de confirmación
        localStorage.setItem('registrationData', JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString()
        }))
        
        // Redireccionar a la página de confirmación
        router.push('/registro-exitoso')
      } else {
        console.error('❌ ERROR EN LA API:', {
          status: response.status,
          statusText: response.statusText,
          responseContent: responseData
        })
        alert(`Error ${response.status}: ${responseData.error || response.statusText}\nVerifica la consola para más detalles.`)
      }
    } catch (error) {
      console.error('🚨 ERROR DE CONEXIÓN:', error)
      alert('Error de conexión. Verifica tu internet y la consola para más detalles.')
    } finally {
      setIsSubmitting(false)
      
      // Reset reCAPTCHA
      if (window.grecaptcha) {
        window.grecaptcha.reset();
      }
      setRecaptchaToken(null);
    }
  }
  
  // Lista de carreras disponibles con sus códigos
  const carreras = [
    { codigo: "", nombre: "Selecciona una carrera de interés" },
    { codigo: "118", nombre: "Administración" },
    { codigo: "115", nombre: "Administración y Finanzas" },
    { codigo: "2403", nombre: "Administración y Gestión del Talento Humano" },
    { codigo: "104", nombre: "Administración y Gestión Pública" },
    { codigo: "117", nombre: "Administración y Marketing" },
    { codigo: "320", nombre: "Administración y Negocios Digitales" },
    { codigo: "114", nombre: "Administración y Negocios Internacionales" },
    { codigo: "2404", nombre: "Ciencia de la Computación" },
    { codigo: "2407", nombre: "Contabilidad y Finanzas" },
    { codigo: "106", nombre: "Derecho" },
    { codigo: "321", nombre: "Educación con especialidad en innovación y aprendizaje digital" },
    { codigo: "130", nombre: "Ingeniería Ambiental" },
    { codigo: "129", nombre: "Ingeniería de Sistemas e Informática" },
    { codigo: "109", nombre: "Ingeniería Empresarial" },
    { codigo: "126", nombre: "Ingeniería Industrial" },
    { codigo: "125", nombre: "Psicología" }
  ]

  // Lista de ciudades disponibles con sus códigos
  const ciudades = [
    { codigo: "", nombre: "Selecciona tu ciudad" },
    { codigo: "1", nombre: "AMAZONAS" },
    { codigo: "2", nombre: "ANCASH" },
    { codigo: "3", nombre: "APURIMAC" },
    { codigo: "4", nombre: "AREQUIPA" },
    { codigo: "5", nombre: "AYACUCHO" },
    { codigo: "6", nombre: "CAJAMARCA" },
    { codigo: "7", nombre: "PROV. CONST. DEL CALLAO" },
    { codigo: "8", nombre: "CUSCO" },
    { codigo: "9", nombre: "HUANCAVELICA" },
    { codigo: "10", nombre: "HUANUCO" },
    { codigo: "11", nombre: "ICA" },
    { codigo: "12", nombre: "JUNIN" },
    { codigo: "13", nombre: "LA LIBERTAD" },
    { codigo: "14", nombre: "LAMBAYEQUE" },
    { codigo: "15", nombre: "LIMA" },
    { codigo: "16", nombre: "LORETO" },
    { codigo: "17", nombre: "MADRE DE DIOS" },
    { codigo: "18", nombre: "MOQUEGUA" },
    { codigo: "0", nombre: "No Asignó" },
    { codigo: "19", nombre: "PASCO" },
    { codigo: "20", nombre: "PIURA" },
    { codigo: "21", nombre: "PUNO" },
    { codigo: "22", nombre: "SAN MARTIN" },
    { codigo: "23", nombre: "TACNA" },
    { codigo: "24", nombre: "TUMBES" },
    { codigo: "25", nombre: "UCAYALI" }
  ]

  return (
    <section ref={sectionRef} id="registro" className="relative py-24 bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2039a7_1px,transparent_1px),linear-gradient(to_bottom,#2039a7_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>
      
      {/* Light beams */}
      <div className="absolute top-0 -right-40 w-80 h-80 bg-[#4ce4e0]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 -left-40 w-80 h-80 bg-[#b93afc]/20 rounded-full blur-3xl animate-pulse"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content - Text */}
          <div className="text-white">
            <h2 className={`text-brand-display text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Tu futuro{' '}
              <span className="bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] bg-clip-text text-transparent">
                comienza con un click
              </span>
            </h2>
            
            <p className={`md:text-lg text-md text-white/80 mb-8 ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
              Regístrate ahora y asegura tu lugar en este evento único que te ayudará a encontrar tu camino profesional.
            </p>
            
            <div className="space-y-4">
              <div className={`flex items-center ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                <div className="bg-[#b93afc]/20 p-2 rounded-lg mr-4">
                  <Calendar className="w-6 h-6 text-[#4ce4e0]" />
                </div>
                <span>Jueves 09 de octubre de 2025</span>
              </div>
              <div className={`flex items-center ${isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
                <div className="bg-[#4ce4e0]/20 p-2 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-[#b93afc]" />
                </div>
                <span>Evento Online</span>
              </div>
            </div>
          </div>
          
          {/* Right content - Form */}
          <div className={`bg-[#1e1b4b]/60 backdrop-blur-xl border border-[#2039a7]/40 rounded-2xl p-8 shadow-xl shadow-[#b93afc]/10 animate-fade-in-scale ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            {submitted ? (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-brand-heading text-2xl text-white mb-4">¡Registro exitoso!</h3>
                <p className="text-white/80 mb-6">
                  Te hemos enviado un correo de confirmación con todos los detalles. ¡Te esperamos en UC LIVE!
                </p>
                <Button
                  className="bg-[#b93afc]/30 hover:bg-[#b93afc]/40 text-white"
                  onClick={() => setSubmitted(false)}
                >
                  Volver al formulario
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-brand-heading text-2xl text-white mb-6">Inscríbete ahora</h3>
                
                {/* Primera fila: Nombres y Apellido Paterno */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <User className="w-4 h-4 mr-2 text-[#4ce4e0]" />
                      Nombres
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#4ce4e0]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#4ce4e0] focus:border-transparent transition-all"
                      placeholder="Ingresa tus nombres"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <User className="w-4 h-4 mr-2 text-[#4ce4e0]" />
                      Apellido Paterno
                    </label>
                    <input
                      type="text"
                      name="apellido_paterno"
                      value={formData.apellido_paterno}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#4ce4e0]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#4ce4e0] focus:border-transparent transition-all"
                      placeholder="Apellido paterno"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <User className="w-4 h-4 mr-2 text-[#b93afc]" />
                      Apellido Materno
                    </label>
                    <input
                      type="text"
                      name="apellido_materno"
                      value={formData.apellido_materno}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#b93afc]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#b93afc] focus:border-transparent transition-all"
                      placeholder="Apellido materno"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <Mail className="w-4 h-4 mr-2 text-[#b93afc]" />
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#b93afc]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#b93afc] focus:border-transparent transition-all"
                      placeholder="nombre@ejemplo.com"
                    />
                  </div>
                </div>
                
                {/* Tercera fila: Celular y Ciudad */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <Phone className="w-4 h-4 mr-2 text-[#4ce4e0]" />
                      Número de celular
                    </label>
                    <input
                      type="tel"
                      name="celular"
                      value={formData.celular}
                      onChange={handleChange}
                      required
                      minLength={9}
                      maxLength={9}
                      pattern="[0-9]{9}"
                      title="El número de celular debe tener exactamente 9 dígitos"
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#4ce4e0]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#4ce4e0] focus:border-transparent transition-all"
                      placeholder="987654321"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <User className="w-4 h-4 mr-2 text-[#4ce4e0]" />
                      DNI
                    </label>
                    <input
                      type="text"
                      name="dni"
                      value={formData.dni}
                      onChange={handleChange}
                      required
                      minLength={8}
                      maxLength={8}
                      pattern="\d{8}"
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#4ce4e0]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#4ce4e0] focus:border-transparent transition-all"
                      placeholder="12345678"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-[#4ce4e0]" />
                      Ciudad
                    </label>
                    <select
                      name="ciudad"
                      value={formData.ciudad}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#4ce4e0]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#4ce4e0] focus:border-transparent transition-all"
                    >
                      {ciudades.map((ciudad, index) => (
                        <option 
                          key={index} 
                          value={ciudad.codigo}
                          disabled={index === 0}
                          className="bg-[#1e1b4b] text-white"
                        >
                          {ciudad.nombre}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="flex items-center text-white mb-2 text-sm">
                      <BookOpen className="w-4 h-4 mr-2 text-[#b93afc]" />
                      Carrera de interés
                    </label>
                    <select
                      name="carrera"
                      value={formData.carrera}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-[#2039a7]/20 border border-[#b93afc]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#b93afc] focus:border-transparent transition-all"
                    >
                      {carreras.map((carrera, index) => (
                        <option 
                          key={index} 
                          value={carrera.codigo}
                          disabled={index === 0}
                          className="bg-[#1e1b4b] text-white"
                        >
                          {carrera.nombre}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={isSubmitting || !privacyPolicyAccepted}
                  className="w-full py-6 bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] hover:from-[#3ad0cc] hover:via-[#a028ea] hover:to-[#93d4ff] text-white text-lg font-neue-plak-semibold rounded-xl shadow-lg shadow-[#b93afc]/30 relative overflow-hidden group animate-glow"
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
                
                {/* Google reCAPTCHA */}
                <div className="mt-6 mb-6 flex justify-center">
                  <div 
                    ref={recaptchaRef}
                    className="g-recaptcha" 
                    data-sitekey={process.env.NEXT_PUBLIC_CAPTCHA_PUBLIC_KEY}
                    data-callback="onRecaptchaSuccess"
                    data-theme="dark"
                  ></div>
                </div>
                
                {/* Privacy policy acceptance */}
                <div className="mt-6">
                  <div className="flex items-start space-x-3 bg-gradient-to-r from-[#2039a7]/30 via-[#60299b]/30 to-[#2039a7]/30 p-4 rounded-lg border border-[#4ce4e0]/30 backdrop-blur-sm transform hover:shadow-md hover:border-[#4ce4e0]/40 transition-all duration-300">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="privacy-policy"
                        name="privacy-policy"
                        type="checkbox"
                        checked={privacyPolicyAccepted}
                        onChange={(e) => setPrivacyPolicyAccepted(e.target.checked)}
                        required
                        className="w-5 h-5 bg-[#2039a7]/20 border-[#4ce4e0]/30 rounded text-[#b93afc] focus:ring-offset-0 focus:ring-[#4ce4e0] focus:ring-2"
                      />
                    </div>
                    <div className="text-sm flex-1">
                      <label htmlFor="privacy-policy" className="text-white/80 leading-relaxed inline">
                        He leído y acepto la{' '}
                        <button
                          type="button"
                          onClick={() => setIsPrivacyPolicyModalOpen(true)}
                          className="text-[#4ce4e0] hover:text-[#a7e2ff] underline focus:outline-none font-semibold transition-colors inline"
                        >
                          política de privacidad
                        </button>
                        {' '}de la{' '}
                        <span className="bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] bg-clip-text text-transparent font-semibold inline whitespace-nowrap">
                          Universidad Continental
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      
      {/* Modal de política de privacidad */}
      <PrivacyPolicyModal 
        isOpen={isPrivacyPolicyModalOpen} 
        onClose={() => setIsPrivacyPolicyModalOpen(false)} 
      />
    </section>
  )
}
