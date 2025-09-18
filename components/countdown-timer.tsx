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
    <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-white/40 self-center pb-8">
      :
    </div>
  )

  return (
    <div className="relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <h3 className="text-center text-xl md:text-2xl font-neue-plak-semibold text-white mb-8">Tiempo restante para el evento</h3>
        <div className="flex justify-center items-center">
          {/* Days Unit */}
          <div className="flex flex-col items-center px-4 md:px-6">
            <div className="relative">
              <div className="text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                {timeLeft.days.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-pink-400/20 text-pink-400">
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
          <div className="flex flex-col items-center px-4 md:px-6">
            <div className="relative">
              <div className="text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text text-transparent">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-purple-400/20 text-purple-400">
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
          <div className="flex flex-col items-center px-4 md:px-6">
            <div className="relative">
              <div className="text-7xl md:text-8xl lg:text-9xl font-bold font-neue-plak-bold bg-gradient-to-r from-cyan-400 to-teal-600 bg-clip-text text-transparent">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5">
                <div className="text-xs md:text-sm px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-400">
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
