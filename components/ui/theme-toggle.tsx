'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  // Estado para el modo oscuro - iniciado como true por defecto
  const [darkMode, setDarkMode] = useState<boolean>(true)
  
  // Al cargar, intentar obtener la preferencia del usuario desde localStorage
  // o usar modo oscuro por defecto si no hay preferencia guardada
  useEffect(() => {
    // Verifica si estamos en el navegador antes de acceder a localStorage
    if (typeof window !== 'undefined') {
      // Si no existe valor en localStorage, usar dark mode por defecto
      const isDarkMode = localStorage.getItem('darkMode') === null 
        ? true 
        : localStorage.getItem('darkMode') === 'true'
      
      setDarkMode(isDarkMode)
      
      // Aplicar clase al elemento html basado en la preferencia
      if (isDarkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      
      // Guardar preferencia por defecto si no existe
      if (localStorage.getItem('darkMode') === null) {
        localStorage.setItem('darkMode', 'true')
      }
    }
  }, [])
  
  // Función para cambiar entre modos
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    
    // Guardar preferencia en localStorage
    localStorage.setItem('darkMode', String(newDarkMode))
    
    // Actualizar clase en el elemento html
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }
  
  return (
    <button
      onClick={toggleDarkMode}
      className="rounded-full p-2 bg-slate-800/50 dark:bg-slate-200/20 backdrop-blur-lg border border-slate-700/50 dark:border-white/20 text-slate-200 dark:text-white hover:bg-slate-700/70 dark:hover:bg-white/30 transition-colors"
      aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {darkMode ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}
