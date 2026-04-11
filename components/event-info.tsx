'use client'

import { User } from 'lucide-react'
import { useRef } from 'react'
import { useInView } from '@/lib/useInView'

export default function EventInfo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, 0.3);
  
  return (
    <section ref={sectionRef} id="ponentes" className="relative bg-gradient-to-br from-[#0f1729] via-blue-950/20 to-purple-950/20 overflow-hidden pt-16">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)] pointer-events-none"></div>
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl mb-10">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-neue-plak-semibold mb-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="relative flex h-2 w-2">
              <span className={`${isVisible ? 'animate-ping' : ''} absolute inline-flex h-full w-full rounded-full bg-white opacity-75`}></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Evento en vivo
          </div>
          <h2 className={`text-brand-display text-3xl md:text-4xl mb-3 text-white ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
            Jueves 09 de octubre
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span className="font-neue-plak-semibold">7:00 p.m</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.559-.499-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.559.499.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.497-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
              </svg>
              <span className="font-neue-plak-semibold">Virtual</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-neue-plak-semibold">Gratuito</span>
            </div>
          </div>
        </div>
        
        {/* Speakers Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 hidden md:block"></div>
          
          {/* Host section - Timeline item 1 */}
          <div className="relative mb-12 md:mb-20">
            <div className="flex flex-col md:flex-row items-center">
              {/* Content Left */}
              <div className={`w-full md:w-1/2 md:pr-12 mb-8 md:mb-0 animate-slide-right ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                <div className="bg-[#1e293b] backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-blue-700/50 transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </div>
                    <span className="text-sm font-neue-plak-semibold text-blue-400 uppercase tracking-wide">Anfitrión Principal</span>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-[#0f172a] rounded-lg flex items-center justify-center border border-[#2039a7]/50">
                      <User className="w-5 h-5 text-[#4ce4e0]" />
                    </div>
                    <h3 className="text-brand-heading text-2xl text-white">
                      Flavio Gálvez
                    </h3>
                  </div>
                  
                  <ul className="text-white text-sm leading-relaxed mb-4 space-y-2 list-none pl-1">
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Influencer empresarial y comunicador con más de 420 mil seguidores en plataformas digitales.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Miembro del jurado más joven de los premios Effie durante 2024 y 2025.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Especialista destacado en marketing digital, growth hacking y estrategias empresariales.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Conferencista reconocido a nivel internacional en temas de transformación e innovación.</span>
                    </li>
                  </ul>
                  
                  <div className="flex space-x-3 mt-4">
                    <a href="https://www.tiktok.com/@flaviogalvezq" target="_blank" rel="noopener noreferrer" className="inline-block" onClick={(e) => {window.open('https://www.tiktok.com/@flaviogalvezq', '_blank'); e.preventDefault();}}>
                      <div className="w-8 h-8 bg-[#0f172a] rounded-full flex items-center justify-center border border-[#2039a7]/50">
                        <svg className="w-4 h-4 text-[#4ce4e0]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                        </svg>
                      </div>
                    </a>
                    <a href="https://www.instagram.com/flaviogalvezq" target="_blank" rel="noopener noreferrer" className="inline-block" onClick={(e) => {window.open('https://www.instagram.com/flaviogalvezq', '_blank'); e.preventDefault();}}>
                      <div className="w-8 h-8 bg-[#0f172a] rounded-full flex items-center justify-center border border-[#2039a7]/50">
                        <svg className="w-4 h-4 text-[#b93afc]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg hidden md:block z-10"></div>
              
              {/* Image Right */}
              <div className={`w-full md:w-1/2 md:pl-12 animate-slide-left ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
                    <img 
                      src="/images/img-host-evento.jpg" 
                      alt="Flavio Gálvez" 
                      className="w-full h-1/2 object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Ponente Internacional - Timeline item 2 */}
          <div className="relative">
            <div className="flex flex-col md:flex-row-reverse items-center">
              {/* Content Right */}
              <div className={`w-full md:w-1/2 md:pl-12 mb-8 md:mb-0 animate-slide-left ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
                <div className="bg-[#1e293b] backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-purple-700/50 transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                    </div>
                    <span className="text-sm font-neue-plak-semibold text-purple-400 uppercase tracking-wide">Ponente Internacional</span>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-[#0f172a] rounded-lg flex items-center justify-center border border-[#2039a7]/50">
                      <User className="w-5 h-5 text-[#4ce4e0]" />
                    </div>
                    <h3 className="text-brand-heading text-2xl text-white">
                      Pedro David Espinoza
                    </h3>
                  </div>
                  
                  <ul className="text-white text-sm leading-relaxed mb-4 space-y-2 list-none pl-1">
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Conferencista destacado de TED, inversionista estratégico y autor de múltiples publicaciones.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Creador y fundador de SmileyGo, empresa tecnológica con operaciones en más de 30 países.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Incluido en la prestigiosa lista Silicon Valley 40 Under 40 durante el año 2024.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Presentador de más de 300 conferencias para compañías como Microsoft, Meta y Salesforce.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Referente mundial en estrategias de innovación empresarial y transformación tecnológica.</span>
                    </li>
                  </ul>
                  
                  <div className="flex space-x-3 mt-4">
                    <a href="https://www.linkedin.com/in/pedrodavidespinoza/?originalSubdomain=pe" target="_blank" rel="noopener noreferrer" className="inline-block" onClick={(e) => e.stopPropagation()}>
                      <div className="w-8 h-8 bg-[#0f172a] rounded-full flex items-center justify-center border border-[#2039a7]/50">
                        <svg className="w-4 h-4 text-[#4ce4e0]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </div>
                    </a>
                    <a href="https://www.instagram.com/pedrodavidespinoza/?hl=es-la" target="_blank" rel="noopener noreferrer" className="inline-block" onClick={(e) => e.stopPropagation()}>
                      <div className="w-8 h-8 bg-[#0f172a] rounded-full flex items-center justify-center border border-[#2039a7]/50">
                        <svg className="w-4 h-4 text-[#b93afc]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                      </div>
                    </a>
                    <a href="https://www.pedroespinoza.com/" target="_blank" rel="noopener noreferrer" className="inline-block" onClick={(e) => e.stopPropagation()}>
                      <div className="w-8 h-8 bg-[#0f172a] rounded-full flex items-center justify-center border border-[#2039a7]/50">
                        <svg className="w-4 h-4 text-[#4ce4e0]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.22zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.031-1.718.1-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z"/>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg hidden md:block z-10"></div>
              
              {/* Image Left */}
              <div className={`w-full md:w-1/2 md:pr-12 animate-slide-right ${isVisible ? '' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
                    <img 
                      src="/images/img-pedro-invitado.jpeg" 
                      alt="Pedro David Espinoza" 
                      className="w-full h-1/2 object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
