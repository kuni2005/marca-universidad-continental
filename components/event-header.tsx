'use client'
import Link from 'next/link'

// Componente para animar el texto como typing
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
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import React from 'react'

const menuItems = [
    { name: 'Programa', href: '#hero-section' },
    { name: 'Ponentes', href: '#ponentes' },
    { name: 'Premios', href: '#premios' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Registro', href: '#registro' },
]

export const EventHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    
    const handleNavClick = (href: string) => {
        setMenuState(false); // Cerrar menú mobile
        
        // Smooth scroll a la sección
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
            <nav
                data-state={menuState && 'active'}
                className="bg-white/90 dark:bg-slate-900/90 fixed z-20 w-full border-b border-gray-200/10 dark:border-gray-800/10 backdrop-blur-xl shadow-md">
                <div className="mx-auto max-w-6xl px-6 transition-all duration-300">
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Link
                                href="/"
                                aria-label="Ir al inicio"
                                className="flex items-center space-x-2 group">
                                <Image src="/images/img-logo-uclive-1.png" alt="Logo UC LIVE" width={48} height={48} className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-lg transition-transform group-hover:scale-105" />
                                <span className="text-xs sm:text-sm font-neue-plak-semibold border-l border-gray-700/50 pl-2 sm:pl-3 relative">
                                    <TypingText text="Punto de Partida" className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent" />
                                </span>
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Cerrar Menú' : 'Abrir Menú'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>
                        </div>

                        <div
                            data-state={menuState ? 'open' : 'closed'}
                            className="data-[state=open]:visible data-[state=open]:opacity-100 data-[state=closed]:invisible data-[state=closed]:opacity-0 lg:data-[state=closed]:visible lg:data-[state=closed]:opacity-100 absolute top-full left-0 z-10 w-full origin-top-right overflow-y-auto overscroll-contain border-b border-t border-gray-200/20 dark:border-gray-800/20 bg-white/95 dark:bg-slate-900/95 py-8 backdrop-blur-xl transition-all duration-300 ease-in-out lg:relative lg:top-0 lg:z-0 lg:block lg:w-auto lg:border-0 lg:bg-transparent lg:py-0 lg:opacity-100 lg:backdrop-blur-none">
                            <div className="m-auto flex max-w-xs flex-col items-center gap-x-6 gap-y-4 lg:m-0 lg:max-w-none lg:flex-row">
                                {/* Menú de navegación */}
                                <div className="flex flex-col items-center gap-4 lg:flex-row">
                                    {menuItems.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleNavClick(item.href)}
                                            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2 text-base font-neue-plak-semibold transition-colors cursor-pointer"
                                        >
                                            {item.name}
                                        </button>
                                    ))}
                                </div>

                                {/* Elementos de la derecha */}
                                <div className="flex items-center lg:ml-auto">
                                    <ThemeToggle />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
