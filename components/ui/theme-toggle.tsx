'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  // Siempre en modo oscuro
  const [darkMode, setDarkMode] = useState<boolean>(true)
  
  // Al cargar, forzar modo oscuro
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Forzar dark mode
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    }
  }, [])
  
  // No permitir cambio de modo
  const toggleDarkMode = () => {
    // No hacer nada, mantener en modo oscuro
    setDarkMode(true)
    
    // Siempre guardar como true
    localStorage.setItem('darkMode', 'true')
    
    // Asegurar que el modo oscuro siempre esté activado
    document.documentElement.classList.add('dark')
  }
  
  return (
    <button
      onClick={toggleDarkMode}
      className="rounded-full p-2.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 dark:from-blue-400/10 dark:via-indigo-400/10 dark:to-purple-400/10 backdrop-blur-lg border border-blue-300/30 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-300 hover:from-blue-500/30 hover:via-indigo-500/30 hover:to-purple-500/30 dark:hover:from-blue-400/20 dark:hover:via-indigo-400/20 dark:hover:to-purple-400/20 transition-all duration-300 shadow-sm shadow-indigo-500/10 dark:shadow-indigo-400/10"
      aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {darkMode ? (
        <Sun className="h-5 w-5 text-amber-500 drop-shadow-md" />
      ) : (
        <Moon className="h-5 w-5 text-indigo-600 drop-shadow-md" />
      )}
    </button>
  )
}
