'use client'

import { useEffect } from 'react'

// Este componente ya no tiene una interfaz de usuario, solo asegura que siempre estemos en modo oscuro
export function ThemeToggle() {
  // Al cargar, forzar modo oscuro de manera más agresiva
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Forzar dark mode
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
      
      // Aplicar estilos CSS en runtime
      document.documentElement.style.setProperty('--background', '10 10 10')
      document.documentElement.style.setProperty('--foreground', '240 240 240')
      document.documentElement.style.setProperty('color-scheme', 'dark')

      // Aplicar forzosamente dark mode cada 500ms durante los primeros 5 segundos
      // para lidiar con posibles cambios dinámicos
      let attempts = 0
      const interval = setInterval(() => {
        document.documentElement.classList.add('dark')
        document.body.classList.add('dark')
        attempts++
        if (attempts >= 10) clearInterval(interval)
      }, 500)

      return () => clearInterval(interval)
    }
  }, [])
  
  // No renderiza nada, solo es un componente funcional para forzar el modo oscuro
  return null
}
