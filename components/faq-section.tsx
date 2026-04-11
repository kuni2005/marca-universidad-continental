'use client'

import { useState, useRef } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useInView } from '@/lib/useInView'

export default function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, 0.3);
  const faqs = [
    {
      question: "¿Qué necesito para participar?",
      answer: "Solo necesitas registrarte en el formulario de inscripción. UC LIVE: Punto de partida es el inicio de un viaje transformador, abierto para todos los jóvenes y adultos que buscan descubrir cómo la educación virtual puede ser un camino de libertad, crecimiento y conexión global."
    },
    {
      question: "¿Tiene costo?",
      answer: "¡No! El evento es completamente gratuito. Queremos que vivas esta experiencia sin barreras, porque creemos que la educación que conecta con el mundo debe estar al alcance de todos. Solo regístrate para participar."
    },
    {
      question: "¿Puedo asistir sin saber mi carrera?",
      answer: "Claro que sí. Este evento está diseñado justamente para inspirarte, orientarte y mostrarte que aún sin tener definida tu carrera, puedes empezar a construir tu historia y encontrar un propósito que te conecte con el mundo."
    },
    {
      question: "¿Cómo accedo el día del evento?",
      answer: "El jueves 9 de octubre a las 7:00 p.m. podrás conectarte fácilmente a través de nuestro YouTube y Facebook Live.  Una vez te registres, recibirás un recordatorio con el acceso para que no te pierdas este inicio de tu viaje académico. Y solo registrándote podrás ser parte de los sorteos."
    },
  ]
  
  // Estado para manejar qué pregunta está actualmente expandida
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  
  // Función para alternar la visibilidad de la respuesta
  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  }

  return (
    <section ref={sectionRef} id="faq-section" className="relative py-16 bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2039a7_1px,transparent_1px),linear-gradient(to_bottom,#2039a7_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10 pointer-events-none"></div>
      
      <div className="absolute top-20 -left-40 w-80 h-80 bg-[#4ce4e0]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 -right-40 w-80 h-80 bg-[#b93afc]/20 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#b93afc]/20 mb-6 animate-fade-in-scale ${isVisible ? '' : 'opacity-0'}`}>
            <svg className="w-6 h-6 text-[#4ce4e0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <h2 className={`text-brand-display text-3xl md:text-5xl mb-6 text-white ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
            Tu futuro <span className="bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] bg-clip-text text-transparent">comienza con un click</span>
          </h2>
          
          <p className={`md:text-xl text-md text-white/80 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            Encuentra respuestas a las dudas más comunes sobre UC LIVE
          </p>
          
          <div className={`w-24 h-1 bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] rounded-full mx-auto mt-8 ${isVisible ? 'animate-expand-width' : 'opacity-0'}`} style={{ animationDelay: isVisible ? '0.3s' : '0s' }}></div>
        </div>
        
        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`mb-4 overflow-hidden border ${
                activeIndex === index 
                  ? 'border-[#b93afc]/40 bg-[#1e1b4b]/70 shadow-lg shadow-[#b93afc]/10'
                  : 'border-[#2039a7]/40 bg-[#1e1b4b]/40'
              } rounded-xl backdrop-blur-sm transition-all duration-300 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: isVisible ? `${0.4 + index * 0.1}s` : '0s' }}
            >
              {/* Question header - clickable */}
              <button
                className="flex items-center justify-between w-full px-6 py-5 text-left"
                onClick={() => toggleFaq(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-neue-plak-semibold text-white">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-[#4ce4e0] transition-transform duration-300" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#a7e2ff]/70 transition-transform duration-300" />
                )}
              </button>
              
              {/* Answer content - collapsible */}
              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 pt-0 text-white/80">
                  {faq.answer}
                </div>
                
                {/* Gradient separator */}
                <div className="w-full h-0.5 bg-gradient-to-r from-[#4ce4e0]/40 via-[#b93afc]/40 to-[#a7e2ff]/40"></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional support info */}
        <div className="mt-12 text-center">
          <p className="text-white/80">
            ¿Tienes más preguntas? Escríbenos a{' '}
            <a href="mailto:marcadistancia@continental.edu.pe" className="text-[#4ce4e0] hover:underline hover:text-[#a7e2ff] transition-colors">
              marcadistancia@continental.edu.pe
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
