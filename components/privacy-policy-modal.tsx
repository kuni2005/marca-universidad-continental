'use client'

import { useState, useEffect } from 'react'
import { X, Shield, Lock, UserCheck, Info } from 'lucide-react'

interface PrivacyPolicyModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  const [mounted, setMounted] = useState(false)
  const [animateIn, setAnimateIn] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Animar entrada
    if (isOpen) {
      // Pequeño retraso para la animación
      setTimeout(() => setAnimateIn(true), 50)
    } else {
      setAnimateIn(false)
    }
    
    const prevOverflow = document.body.style.overflow

    // Manejar el cierre con la tecla Escape
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    
    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
      // Prevenir scroll cuando el modal está abierto
      document.body.style.overflow = 'hidden'
    }
    
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = prevOverflow
      // document.body.style.overflow = 'auto'
    }
  }, [isOpen, onClose])

  // Para evitar errores de hidratación
  if (!mounted) return null
  
  if (!isOpen) return null

  return (
    <div data-uc-modal className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      {/* Overlay para cerrar al hacer clic fuera */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      
      {/* Contenedor del modal */}
      <div 
        className={`relative max-w-4xl w-full max-h-[85vh] overflow-y-auto bg-gradient-to-b from-gray-900 to-blue-950 border border-blue-500/30 rounded-2xl shadow-2xl shadow-blue-900/30 transition-all duration-300 ${
          animateIn ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Encabezado con decoración */}
        <div className="bg-gradient-to-r from-blue-800 via-purple-800 to-blue-800 rounded-t-2xl p-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/img-logo-universidad-continental.png')] bg-center opacity-5 bg-no-repeat bg-contain"></div>
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-blue-300 mr-4" />
              <h2 className="text-3xl font-neue-plak-semibold text-white">Política de Privacidad</h2>
            </div>
            
            {/* Botón de cierre */}
            <button 
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
              aria-label="Cerrar"
            >
              <X size={22} />
            </button>
          </div>
        </div>
        
        {/* Contenido */}
        <div className="p-6 md:p-8">
          {/* Introducción con icono */}
          <div className="flex items-start space-x-4 mb-8 bg-blue-900/20 p-4 rounded-lg border border-blue-500/20">
            <Info className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
            <p className="text-blue-100">
              En la Universidad Continental nos preocupamos por la confidencialidad y protección de tus datos personales. 
              Por ello, y para garantizarte su absoluta privacidad, empleamos altos estándares de seguridad, 
              conforme a lo establecido en la Ley de Protección de Datos Personales – Ley N° 29733 y su reglamento 
              aprobado por el Decreto Supremo N° 003-2013-JUS (&quot;Las normas de protección de datos personales&quot;).
            </p>
          </div>
          
          <div className="space-y-6 text-blue-100">
            <div className="bg-blue-950/30 p-5 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl text-white font-semibold mb-3">Como usuario o interesado</h3>
              <p className="mb-3">
                Otorgas tu consentimiento expreso para que los datos personales que facilites queden incorporados 
                en el Banco de Datos de la Universidad y sean tratados para absolver sus consultas y realizar 
                comunicaciones por cualquier canal, enviarle contenidos académicos, brindarle información publicitaria 
                de los productos y servicios de la Universidad, seguimiento de un eventual proceso de admisión o 
                matrícula, análisis de perfiles, publicidad y prospección comercial, fines estadísticos, históricos, 
                científicos, atención de reclamos, invitación a eventos, mantenimiento del registro de postulantes, 
                realización de encuestas y emisión de comprobantes electrónicos.
              </p>
              
              <p>
                El usuario autoriza a la Universidad Continental a mantener sus datos personales en el banco de datos 
                referido en tanto sean útiles para la finalidad indicada y excepcionalmente, podrá compartir la 
                información a terceros, a efectos de cumplir con los fines descritos, para lo que se adoptarán las 
                medidas de seguridad y protección de confidencialidad.
              </p>
            </div>
            
            <div className="bg-purple-950/30 p-5 rounded-lg border-l-4 border-purple-500">
              <h3 className="text-xl text-white font-semibold mb-3">Como estudiante y egresado</h3>
              <p className="mb-3">Si eres estudiante o egresado de nuestra Universidad, utilizaremos tu información para los siguientes fines:</p>
              
              <ul className="list-disc pl-5 space-y-1 mb-4">
                <li>Gestión académica</li>
                <li>Prestación u ofrecimiento de servicios de la Universidad</li>
                <li>Invitación a eventos académicos, culturales y deportivos</li>
                <li>Atención de consultas y reclamos</li>
                <li>Actualización de tus datos</li>
                <li>Cobro de deudas por los servicios educativos prestados</li>
                <li>Realización de encuestas</li>
                <li>Evaluación de solicitudes de crédito educativo y becas</li>
                <li>Certificación, acreditación y licenciamiento institucional</li>
                <li>Gestión de oportunidades laborales en la bolsa de trabajo</li>
                <li>Obtención de grados académicos y títulos profesionales</li>
              </ul>
              
              <p>
                Adicionalmente, utilizaremos tus datos como nombres y apellidos, correo electrónico, fotografías 
                y grabaciones, unidad académica, grados académicos, títulos profesionales, distinciones, premios 
                obtenidos, publicaciones, producciones e investigaciones, de ser el caso, para difundirlos en 
                nuestro portal web.
              </p>
            </div>
            
            <div className="flex items-start space-x-4 bg-blue-900/20 p-5 rounded-lg border border-blue-500/20">
              <UserCheck className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-xl text-white mb-2">Derechos del usuario</h3>
                <p className="text-blue-100">
                  Como usuario, estudiante, egresado, colaborador y/o docente podrás ejercer tu derecho de acceso, 
                  actualización, rectificación, inclusión, oposición y supresión o cancelación de datos personales 
                  enviando un correo electrónico a <a href="mailto:datospersonales@continental.edu.pe" className="text-blue-300 hover:text-blue-200 underline">datospersonales@continental.edu.pe</a> 
                  o presentándolo físicamente en recepción de nuestra Universidad, en cualquiera de los campus en 
                  las ciudades donde opera.
                </p>
              </div>
            </div>
            
            {/* Footer con imagen de seguridad */}
            <div className="mt-8 border-t border-white/10 pt-6 flex items-center justify-between text-sm text-blue-200/70">
              <div className="flex items-center">
                <Lock className="w-4 h-4 mr-2 text-blue-300" />
                <span>Información protegida según Ley N° 29733</span>
              </div>
              <div>Universidad Continental © {new Date().getFullYear()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
