'use client'

import { Mic, Users2, UserCheck, Gift, Globe } from "lucide-react"

export default function EventServices() {
  const services = [
    {
      title: "Charlas inspiradoras",
      icon: <Mic className="w-8 h-8" />,
      bgClass: "bg-blue-50 dark:bg-blue-950/30",
      iconClass: "text-blue-600 dark:text-blue-400"
    },
    {
      title: "Historias de éxito",
      icon: <Users2 className="w-8 h-8" />,
      bgClass: "bg-purple-50 dark:bg-purple-950/30",
      iconClass: "text-purple-600 dark:text-purple-400"
    },
    {
      title: "Conducción dinámica",
      icon: <UserCheck className="w-8 h-8" />,
      bgClass: "bg-pink-50 dark:bg-pink-950/30",
      iconClass: "text-pink-600 dark:text-pink-400"
    },
    {
      title: "Premios exclusivos",
      icon: <Gift className="w-8 h-8" />,
      bgClass: "bg-cyan-50 dark:bg-cyan-950/30",
      iconClass: "text-cyan-600 dark:text-cyan-400"
    },
    {
      title: "Networking global",
      icon: <Globe className="w-8 h-8" />,
      bgClass: "bg-emerald-50 dark:bg-emerald-950/30",
      iconClass: "text-emerald-600 dark:text-emerald-400"
    }
  ]

  return (
    <section className="relative py-16 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute top-0 -left-80 w-[50rem] h-[50rem] bg-gradient-to-r from-purple-400/5 to-blue-400/5 dark:from-purple-900/20 dark:to-blue-900/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-80 w-[50rem] h-[50rem] bg-gradient-to-r from-pink-400/5 to-purple-400/5 dark:from-pink-900/20 dark:to-purple-900/20 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-brand-display text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
             Lo que vivirás en UC LIVE 
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Services grid - New balanced design */}
        <div className="mt-10">
          {/* First row: 2 items centered */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 max-w-lg mx-auto mb-4">
            {services.slice(0, 2).map((service, index) => (
              <div 
                key={index} 
                className="group relative p-3 sm:p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 text-center"
              >
                {/* Top corner glow dot */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-70 group-hover:animate-ping"></div>
                
                {/* Service icon - now circular */}
                <div className={`mx-auto flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full ${service.bgClass} ${service.iconClass} mb-2 sm:mb-4`}>
                  {service.icon}
                </div>
                
                {/* Title only */}
                <h3 className="text-xs sm:text-sm font-neue-plak-semibold text-gray-900 dark:text-white leading-tight">
                  {service.title}
                </h3>
                
                {/* Bottom glow line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
          
          {/* Second row: 3 items centered */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6 max-w-2xl mx-auto">
            {services.slice(2, 5).map((service, index) => (
              <div 
                key={index + 2} 
                className="group relative p-3 sm:p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 text-center"
              >
                {/* Top corner glow dot */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-70 group-hover:animate-ping"></div>
                
                {/* Service icon - now circular */}
                <div className={`mx-auto flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full ${service.bgClass} ${service.iconClass} mb-2 sm:mb-4`}>
                  {service.icon}
                </div>
                
                {/* Title only */}
                <h3 className="text-xs sm:text-sm font-neue-plak-semibold text-gray-900 dark:text-white leading-tight">
                  {service.title}
                </h3>
                
                {/* Bottom glow line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
