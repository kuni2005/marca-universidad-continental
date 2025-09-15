'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function FaqSection() {
  const faqs = [
    {
      question: "¿Qué necesito para participar?",
      answer: "Solo necesitas un dispositivo con conexión a internet (computadora, tablet o smartphone) y registrarte gratuitamente en el formulario. Te enviaremos un enlace de acceso a tu correo electrónico el día del evento."
    },
    {
      question: "¿Tiene costo?",
      answer: "¡No! UC LIVE: Punto de Partida es un evento completamente gratuito para todos los participantes. Nuestro objetivo es ayudarte a explorar tus opciones de carrera sin barreras de acceso."
    },
    {
      question: "¿Puedo asistir sin saber mi carrera?",
      answer: "¡Absolutamente! De hecho, UC LIVE está especialmente diseñado para estudiantes que aún están explorando sus opciones. Nuestros talleres y asesores te ayudarán a descubrir qué camino profesional podría adaptarse mejor a tus intereses y habilidades."
    },
    {
      question: "¿Cómo accedo el día del evento?",
      answer: "Una vez registrado, recibirás un correo electrónico con un enlace único de acceso 24 horas antes del evento. Solo necesitas hacer clic en ese enlace el día del evento para unirte. También enviaremos recordatorios y materiales previos para que puedas prepararte."
    },
    {
      question: "¿Recibiré certificado?",
      answer: "Sí, todos los participantes que asistan al menos al 70% de las actividades recibirán un certificado digital de participación. Este certificado será enviado a tu correo electrónico en los 5 días hábiles posteriores al evento."
    }
  ]
  
  // Estado para manejar qué pregunta está actualmente expandida
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  
  // Función para alternar la visibilidad de la respuesta
  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative py-16 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      <div className="absolute top-20 -left-40 w-80 h-80 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 -right-40 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-6">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <h2 className="text-brand-display text-3xl md:text-5xl mb-6 text-gray-900 dark:text-white">
            Preguntas Frecuentes
          </h2>
          
          <p className="md:text-xl text-md text-gray-600 dark:text-gray-400">
            Encuentra respuestas a las dudas más comunes sobre UC LIVE
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full mx-auto mt-8"></div>
        </div>
        
        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`mb-4 overflow-hidden border border-gray-200 dark:border-gray-700 rounded-xl ${
                activeIndex === index 
                  ? 'bg-white/80 dark:bg-gray-800/50 shadow-lg'
                  : 'bg-white/50 dark:bg-gray-800/30'
              } backdrop-blur-sm transition-all duration-300`}
            >
              {/* Question header - clickable */}
              <button
                className="flex items-center justify-between w-full px-6 py-5 text-left"
                onClick={() => toggleFaq(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-neue-plak-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 dark:text-blue-400 transition-transform duration-300" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-300" />
                )}
              </button>
              
              {/* Answer content - collapsible */}
              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 pt-0 text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </div>
                
                {/* Gradient separator */}
                <div className="w-full h-0.5 bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-pink-500/40"></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional support info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            ¿Tienes más preguntas? Escríbenos a{' '}
            <a href="mailto:uclive@continental.edu.pe" className="text-blue-600 dark:text-blue-400 hover:underline">
              uclive@continental.edu.pe
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
