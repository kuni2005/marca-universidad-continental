'use client'
import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

function TypingText({ text, className }: { text: string, className?: string }) {
  const [displayed, setDisplayed] = React.useState('');
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [text]);
  return <span className={className}>{displayed}<span className="animate-pulse">|</span></span>;
}

const menuItems = [
    { name: 'Programa', href: '#hero-section' },
    { name: 'Ponentes', href: '#ponentes' },
    { name: 'Premios', href: '#premios' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Registro', href: '#registro' },
]

export const EventHeader = () => {
    const handleNavClick = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    };
    return (
        <header>
            <nav className="bg-[#0B0518] border-b border-purple-900 fixed z-20 w-full shadow-md">
                <div className="mx-auto max-w-6xl">
                    <div className="flex items-center justify-between">
                        {/* Versión móvil: Logos separados en extremos */}
                        <div className="flex items-center w-full justify-between sm:hidden">
                            <div className="flex items-center">
                                <Link href="/" aria-label="Ir al inicio" className="pl-3">
                                    <Image 
                                        src="/images/img-logo-universidad-continental.png" 
                                        alt="Logo Universidad Continental" 
                                        width={140} 
                                        height={48} 
                                        className="h-10" 
                                    />
                                </Link>
                            </div>

                            <div className="pr-3">
                                <Image 
                                    src="/images/img-logo-modalidad-distancia.png" 
                                    alt="Logo Modalidad a Distancia" 
                                    width={90} 
                                    height={54} 
                                    className="h-18" 
                                />
                            </div>
                        </div>
                        
                        {/* Versión desktop: Layout original con todos los logos juntos */}
                        <div className="hidden sm:flex items-center space-x-2">
                            <Link href="/" aria-label="Ir al inicio" className="flex items-center">
                                <Image 
                                    src="/images/img-logo-universidad-continental.png" 
                                    alt="Logo Universidad Continental" 
                                    width={140} 
                                    height={48} 
                                    className="h-9" 
                                />
                                <div className="mx-2 h-8 w-px bg-purple-600/50"></div>
                                <Image 
                                    src="/images/img-logo-modalidad-distancia.png" 
                                    alt="Logo Modalidad a Distancia" 
                                    width={80} 
                                    height={48} 
                                    className="h-20" 
                                />
                                <div className="mx-2 h-8 w-px bg-purple-600/50"></div>
                                <Image 
                                    src="/images/img-logo-uclive-1.png" 
                                    alt="Logo UC LIVE" 
                                    width={48} 
                                    height={48} 
                                    className="h-9" 
                                />
                                <span className="text-sm md:text-base font-bold pl-2 text-fuchsia-500">
                                    <TypingText 
                                        text="Punto de Partida" 
                                        className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent" 
                                    />
                                </span>
                            </Link>
                        </div>

                        <div className="flex items-center">
                            <div className="hidden md:flex items-center space-x-1">
                                {menuItems.map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleNavClick(item.href)}
                                        className="relative text-white hover:text-purple-300 px-3 py-2 text-base font-semibold transition-all duration-300 cursor-pointer"
                                    >
                                        {item.name}
                                        <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-purple-500 transform scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
