'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'

export default function FeaturedVideo() {
  const [isPlaying, setIsPlaying] = useState(false)
  
  // Esta función manejaría la reproducción del video
  const handlePlayVideo = () => {
    setIsPlaying(true)
  }

  return (
    <section id="video" className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-display text-4xl md:text-5xl mb-6 text-gray-900 dark:text-white">
            ¿Qué es <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">UC LIVE</span>?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Conoce la energía y la experiencia de nuestro evento en este video
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full mx-auto mt-8"></div>
        </div>
        
        {/* Video Player */}
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20 dark:shadow-blue-500/10 group">
            {/* Video thumbnail with overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/70 to-black/80 group-hover:opacity-75 transition-opacity duration-300"></div>
            
            {/* Placeholder image - replace with actual thumbnail */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20">
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:20px_20px]"></div>
            </div>
            
            {isPlaying ? (
              // Actual video embed (YouTube/Vimeo) when playing
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1" 
                title="UC LIVE Presentation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              // Play button overlay
              <button
                onClick={handlePlayVideo}
                className="absolute inset-0 flex items-center justify-center w-full h-full focus:outline-none"
                aria-label="Reproducir video"
              >
                <div className="relative group">
                  {/* Glowing effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                  
                  {/* Play button */}
                  <div className="relative flex items-center justify-center w-20 h-20 bg-white dark:bg-gray-900 rounded-full">
                    <Play className="w-8 h-8 text-blue-600 dark:text-blue-400 ml-1" />
                  </div>
                </div>
              </button>
            )}
            
            {/* Video duration badge */}
            {!isPlaying && (
              <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm">
                1:45
              </div>
            )}
          </div>
          
          {/* Video caption */}
          <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Descubre por qué UC LIVE es el punto de partida perfecto para tu futuro profesional
          </div>
        </div>
      </div>
    </section>
  )
}
