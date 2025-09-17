'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function FaqSection() {
  const faqs = [
    {
      question: "¿Qué necesito para participar?",
      answer: "Solo necesitas registrarte en el formulario de inscripción. UC LIVE: Punto de partida es el inicio de un viaje transformador, abierto para todos los jóvenes que buscan descubrir cómo la educación virtual puede ser un camino de libertad, crecimiento y conexión global."
    },
    {
      question: "¿Tiene costo?",
      answer: "¡No! El evento es completamente gratuito. Queremos que vivas esta experiencia sin barreras, porque creemos que la educación que conecta con el mundo debe estar al alcance de todos."
    },
    {
      question: "¿Puedo asistir sin saber mi carrera?",
      answer: "Claro que sí. Este evento está diseñado justamente para inspirarte, orientarte y mostrarte que aún sin tener definida tu carrera, puedes empezar a construir tu historia y encontrar un propósito que te conecte con el mundo."
    },
    {
      question: "¿Cómo accedo el día del evento?",
      answer: "El jueves 9 de octubre a las 7:00 p.m. podrás conectarte fácilmente a través de nuestro YouTube y Facebook Live. Una vez te registres, recibirás un recordatorio con el acceso para que no te pierdas este inicio de tu viaje académico."
    },
    {
      question: "¿Recibiré certificado?",
      answer: "Sí. Al participar y registrarte en UC LIVE recibirás una constancia digital de participación, como respaldo de tu asistencia a un evento que suma beneficios a tu crecimiento académico y personal."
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
