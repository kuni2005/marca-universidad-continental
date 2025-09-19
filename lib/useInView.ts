import { useState, useEffect, RefObject } from 'react';

export function useInView(ref: RefObject<HTMLElement | null>, threshold = 0.2): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);
  // No inicializamos hasAnimated como true para que las animaciones no se disparen hasta que 
  // el elemento sea visible por primera vez
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Si el elemento está visible y no se ha animado antes
        if (entry.isIntersecting && !hasAnimated) {
          setIsIntersecting(true);
          setHasAnimated(true);
        }
        // Si el elemento no está visible y ya se ha animado antes,
        // no reseteamos hasAnimated para evitar que se anime múltiples veces
        else if (!entry.isIntersecting && hasAnimated) {
          setIsIntersecting(false);
          // No reseteamos hasAnimated aquí para que la animación solo ocurra una vez
          // cuando el elemento entra en la vista por primera vez
        }
      },
      {
        threshold: [0, threshold], // Observa al inicio y en el umbral
        rootMargin: '0px 0px -10% 0px', // Activa un poco antes del borde inferior
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold, hasAnimated]);

  return isIntersecting;
}
