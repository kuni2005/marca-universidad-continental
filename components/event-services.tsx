'use client'

import { Mic, Users2, UserCheck, Gift, Globe } from "lucide-react"

export default function EventServices() {
  const services = [
    {
      title: "Charlas inspiradoras",
      icon: <Mic className="w-8 h-8" />,
      bgClass: "bg-[#3b82f6]/20",
      iconClass: "text-[#3b82f6]"
    },
    {
      title: "Historias de éxito",
      icon: <Users2 className="w-8 h-8" />,
      bgClass: "bg-[#8846ff]/20",
      iconClass: "text-[#8846ff]"
    },
    {
      title: "Conducción dinámica",
      icon: <UserCheck className="w-8 h-8" />,
      bgClass: "bg-[#ec4899]/20",
      iconClass: "text-[#ec4899]"
    },
    {
      title: "Premios exclusivos",
      icon: <Gift className="w-8 h-8" />,
      bgClass: "bg-[#06b6d4]/20",
      iconClass: "text-[#06b6d4]"
    },
    {
      title: "Networking global",
      icon: <Globe className="w-8 h-8" />,
      bgClass: "bg-[#10b981]/20",
      iconClass: "text-[#10b981]"
    }
  ]

  return (
    <section className="relative pt-24 pb-16 bg-[#1e1333] overflow-hidden">
      {/* Gradient background */}
      <div className="absolute top-0 -left-80 w-[50rem] h-[50rem] bg-gradient-to-r from-[#8846ff]/20 to-[#3b82f6]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-80 w-[50rem] h-[50rem] bg-gradient-to-r from-[#ec4899]/20 to-[#8846ff]/20 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-brand-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#7a29ff] to-[#ff32e6] inline-block text-transparent bg-clip-text">
             Lo que vivirás en UC LIVE 
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7a29ff] to-[#ff32e6] rounded-full mx-auto mt-4"></div>
        </div>

        {/* Services grid - New balanced design */}
        <div className="mt-10">
          {/* First row: 2 items centered */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 max-w-lg mx-auto mb-4">
            {services.slice(0, 2).map((service, index) => (
              <div 
                key={index} 
                className="group relative p-3 sm:p-4 rounded-2xl border border-[#3b3a55] bg-[#1e293b]/80 backdrop-blur-sm hover:border-[#8846ff]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#8846ff]/5 text-center"
              >
                {/* Top corner glow dot */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8846ff] opacity-70 group-hover:animate-ping"></div>
                
                {/* Service icon - now circular */}
                <div className={`mx-auto flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full ${service.bgClass} ${service.iconClass} mb-2 sm:mb-4`}>
                  {service.icon}
                </div>
                
                {/* Title only */}
                <h3 className="text-xs sm:text-sm font-neue-plak-semibold text-white leading-tight">
                  {service.title}
                </h3>
                
                {/* Bottom glow line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3b82f6] via-[#8846ff] to-[#ec4899] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
          
          {/* Second row: 3 items centered */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6 max-w-2xl mx-auto">
            {services.slice(2, 5).map((service, index) => (
              <div 
                key={index + 2} 
                className="group relative p-3 sm:p-4 rounded-2xl border border-[#3b3a55] bg-[#1e293b]/80 backdrop-blur-sm hover:border-[#8846ff]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#8846ff]/5 text-center"
              >
                {/* Top corner glow dot */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8846ff] opacity-70 group-hover:animate-ping"></div>
                
                {/* Service icon - now circular */}
                <div className={`mx-auto flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full ${service.bgClass} ${service.iconClass} mb-2 sm:mb-4`}>
                  {service.icon}
                </div>
                
                {/* Title only */}
                <h3 className="text-xs sm:text-sm font-neue-plak-semibold text-white leading-tight">
                  {service.title}
                </h3>
                
                {/* Bottom glow line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3b82f6] via-[#8846ff] to-[#ec4899] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
