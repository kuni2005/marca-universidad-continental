'use client'

import { useState, useEffect } from 'react'

type CountdownProps = {
  targetDate: Date
}

export default function CountdownTimer({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date()
      const difference = targetDate.getTime() - now.getTime()

      if (difference <= 0) {
        // Target date has passed
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        clearInterval(intervalId)
        return
      }

      // Calculate time units
      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    // Clean up interval on component unmount
    return () => clearInterval(intervalId)
  }, [targetDate])

  const Separator = () => (
    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white/40 self-center pb-8">
      :
    </div>
  )

  return (
    <div className="relative overflow-hidden bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] py-16 w-full">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_50%)]"></div>
      <div className="absolute top-1/2 left-1/4 w-[40%] h-[40%] bg-gradient-to-br from-[#b93afc]/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[45%] h-[45%] bg-gradient-to-br from-[#4ce4e0]/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute inset-0 bg-[#0f172a]/40"></div>

      {/* Animated gradient dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-[#b93afc]/30 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
        {[...Array(7)].map((_, i) => (
          <div
            key={i + 10}
            className="absolute w-1 h-1 bg-[#4ce4e0]/30 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <h3 className="text-center text-xl md:text-2xl font-neue-plak-semibold mb-8 bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] inline-block text-transparent bg-clip-text mx-auto w-full">Tiempo restante para el evento</h3>
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-0">
          {/* Days Unit */}
          <div className="flex flex-col items-center px-2 sm:px-4 md:px-6">
            <div className="relative">
              <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#b93afc] to-[#4ce4e0] bg-clip-text text-transparent">
                {timeLeft.days.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-[#b93afc]/20 text-[#b93afc]">
                  Días
                </div>
              </div>
            </div>
            <div className="mt-2 text-xs md:text-sm text-gray-400">
              días restantes
            </div>
          </div>
          
          <Separator />
          
          {/* Hours Unit */}
          <div className="flex flex-col items-center px-2 sm:px-4 md:px-6">
            <div className="relative">
              <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#4ce4e0] to-[#a7e2ff] bg-clip-text text-transparent">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-[#4ce4e0]/20 text-[#4ce4e0]">
                  Horas
                </div>
              </div>
            </div>
            <div className="mt-2 text-xs md:text-sm text-gray-400">
              horas restando
            </div>
          </div>
          
          <Separator />
          
          {/* Minutes Unit */}
          <div className="flex flex-col items-center px-2 sm:px-4 md:px-6">
            <div className="relative">
              <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#a7e2ff] to-[#60299b] bg-clip-text text-transparent">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-[#a7e2ff]/20 text-[#a7e2ff]">
                  Minutos
                </div>
              </div>
            </div>
            <div className="mt-2 text-xs md:text-sm text-gray-400">
              minutos restando
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
