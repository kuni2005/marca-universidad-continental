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
  const [initialized, setInitialized] = useState(false)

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
      if (!initialized) setInitialized(true)
    }, 1000)

    // Clean up interval on component unmount
    return () => clearInterval(intervalId)
  }, [targetDate])

  // Separator no longer used as it's inline now

  return (
    <div className="relative overflow-hidden bg-[#0f172a] bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] py-12 sm:py-16 w-full">
      {/* Background elements - fixed position to prevent movement */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.08),transparent_50%)] pointer-events-none z-[-2]"></div>
      <div className="absolute top-1/2 left-1/4 w-[40%] h-[40%] bg-gradient-to-br from-[#b93afc]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[45%] h-[45%] bg-gradient-to-br from-[#4ce4e0]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[#0f172a]/40 pointer-events-none"></div>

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
        <h3 className="text-center text-xl md:text-2xl font-neue-plak-semibold mb-4 sm:mb-6 bg-gradient-to-r from-[#4ce4e0] via-[#b93afc] to-[#a7e2ff] inline-block text-transparent bg-clip-text mx-auto w-full">Tiempo restante para el evento</h3>
        <div className={`flex justify-center items-center space-x-1 sm:space-x-4 min-h-[130px] ${!initialized ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}`}>
          {/* Days Unit */}
          <div className="flex flex-col items-center w-[30%] sm:w-auto">
            <div className="text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-full bg-[#b93afc]/20 text-[#b93afc] mb-2">
              Días
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#b93afc] to-[#4ce4e0] bg-clip-text text-transparent">
              {timeLeft.days.toString().padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] sm:text-xs text-gray-400 h-4 flex items-center">
              días
            </div>
          </div>
          
          <div className="text-2xl sm:text-4xl font-bold text-white/40 self-center">
            :
          </div>
          
          {/* Hours Unit */}
          <div className="flex flex-col items-center w-[30%] sm:w-auto">
            <div className="text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-full bg-[#4ce4e0]/20 text-[#4ce4e0] mb-2">
              Horas
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#4ce4e0] to-[#a7e2ff] bg-clip-text text-transparent">
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] sm:text-xs text-gray-400 h-4 flex items-center">
              horas
            </div>
          </div>
          
          <div className="text-2xl sm:text-4xl font-bold text-white/40 self-center">
            :
          </div>
          
          {/* Minutes Unit */}
          <div className="flex flex-col items-center w-[30%] sm:w-auto">
            <div className="text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-full bg-[#a7e2ff]/20 text-[#a7e2ff] mb-2">
              Minutos
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#a7e2ff] to-[#60299b] bg-clip-text text-transparent">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] sm:text-xs text-gray-400 h-4 flex items-center">
              minutos
            </div>
          </div>
          
          <div className="text-2xl sm:text-4xl font-bold text-white/40 self-center">
            :
          </div>
          
          {/* Seconds Unit */}
          <div className="flex flex-col items-center w-[30%] sm:w-auto">
            <div className="text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-full bg-[#60299b]/20 text-[#60299b] mb-2">
              Segundos
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-neue-plak-bold bg-gradient-to-r from-[#60299b] to-[#b93afc] bg-clip-text text-transparent">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] sm:text-xs text-gray-400 h-4 flex items-center">
              segundos
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
