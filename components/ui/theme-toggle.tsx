'use client'

import { useEffect } from 'react'

// Este componente ya no tiene una interfaz de usuario, solo asegura que siempre estemos en modo oscuro
export function ThemeToggle() {
  // Al cargar, forzar modo oscuro
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Forzar dark mode
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    }
  }, [])
  
  // No renderiza nada, solo es un componente funcional para forzar el modo oscuro
  return null
}
