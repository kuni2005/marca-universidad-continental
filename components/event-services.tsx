'use client'

import { Users2, BookOpen, Gift, Briefcase, Ticket } from "lucide-react"
import { useState, useRef } from "react"
import { useInView } from "@/lib/useInView"

export default function EventServices() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, 0.2);
  
  const services = [
    {
      title: "HISTORIAS DE ÉXITO",
      description: "Alumnos y egresados que te contarán cómo transformaron sus futuros con la educación virtual.",
      icon: <Users2 className="w-8 h-8" />,
      bgClass: "bg-[#b93afc]/20",
      iconClass: "text-[#b93afc]"
    },
    {
      title: "CHARLAS INTERNACIONALES",
      description: "Conocerás claves y pautas de un experto internacional que ampliará tu visión global.",
      icon: <BookOpen className="w-8 h-8" />,
      bgClass: "bg-[#4ce4e0]/20", 
      iconClass: "text-[#4ce4e0]"
    },
    {
      title: "PREMIOS EXCLUSIVOS",
      description: "Puedes ser el ganador de una laptop y ipad y más .. ¡Solo quédate conectado!",
      icon: <Gift className="w-8 h-8" />,
      bgClass: "bg-[#a7e2ff]/20",
      iconClass: "text-[#a7e2ff]"
    },
    {
      title: "RUTAS ACADÉMICAS INTERNACIONALES",
      description: "Conoce la ruta para tener un perfil profesional y académico con una visión global. Vive una experiencia internacional en EE.UU. y México.",
      icon: <Briefcase className="w-8 h-8" />,
      bgClass: "bg-[#2039a7]/20",
      iconClass: "text-[#2039a7]"
    },
    {
      title: "BECAS, DESCUENTOS Y BENEFICIOS EXCLUSIVOS",
      description: "Solo por conectarse accede a una serie de beneficios exclusivos para los conectados.",
      icon: <Ticket className="w-8 h-8" />,
      bgClass: "bg-[#60299b]/20",
      iconClass: "text-[#60299b]"
    }
  ]
  
  // Custom service card component
  const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => (
    <div 
      className="group relative p-6 sm:p-8 rounded-2xl border border-[#2039a7]/30 bg-gradient-to-br from-[#1e293b]/90 to-[#1e1b4b]/90 backdrop-blur-sm hover:border-[#b93afc]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#b93afc]/10 text-center"
      onMouseEnter={() => setActiveService(index)}
      onMouseLeave={() => setActiveService(null)}
    >
      {/* Top corner glow dot */}
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-to-r from-[#4ce4e0] to-[#b93afc] opacity-70 group-hover:animate-ping"></div>
      
      {/* Service icon - circular */}
      <div className={`mx-auto flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-full ${service.bgClass} ${service.iconClass} mb-6 transition-transform duration-300 group-hover:scale-110`}>
        {service.icon}
      </div>
      
      {/* Title */}
      <h3 className="text-sm sm:text-base lg:text-lg font-neue-plak-semibold text-white leading-tight mb-4">
        {service.title}
      </h3>
      
      {/* Description - appears on hover */}
      <div className={`transition-all duration-300 overflow-hidden ${activeService === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          {service.description}
        </p>
      </div>
      
      {/* Bottom glow line on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2039a7] via-[#b93afc] to-[#4ce4e0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </div>
  );

  return (
    <section ref={sectionRef} id="services-section" className="relative pt-24 pb-16 bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_50%)] pointer-events-none"></div>
      <div className={`absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-br from-[#b93afc]/10 to-transparent rounded-full blur-3xl pointer-events-none ${isInView ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}></div>
      <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-[#4ce4e0]/10 to-transparent rounded-full blur-3xl pointer-events-none ${isInView ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000 delay-300`}></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-brand-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] inline-block text-transparent bg-clip-text ${isInView ? 'animate-fade-in' : 'opacity-0'}`}>
             Lo que vivirás en UC LIVE 
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-[#2039a7] via-[#b93afc] to-[#4ce4e0] rounded-full mx-auto mt-4 ${isInView ? 'animate-expand-width' : 'opacity-0'}`}></div>
        </div>

        {/* Services grid - 2 on top, 3 below */}
        <div className="mt-16 max-w-5xl mx-auto">
          {/* First row - 2 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
            {services.slice(0, 2).map((service, index) => (
              <div key={index} className={`transform transition-all duration-700 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${index * 150}ms` }}>
                <ServiceCard service={service} index={index} />
              </div>
            ))}
          </div>
          
          {/* Second row - 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {services.slice(2).map((service, index) => (
              <div key={index + 2} className={`transform transition-all duration-700 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${(index + 2) * 150}ms` }}>
                <ServiceCard service={service} index={index + 2} />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Animated gradient dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 bg-[#b93afc]/30 rounded-full ${isInView ? 'animate-float' : ''}`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              opacity: isInView ? undefined : 0
            }}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <div
            key={i + 15}
            className={`absolute w-1 h-1 bg-[#4ce4e0]/30 rounded-full ${isInView ? 'animate-float' : ''}`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              opacity: isInView ? undefined : 0
            }}
          />
        ))}
      </div>
    </section>
  )
}
