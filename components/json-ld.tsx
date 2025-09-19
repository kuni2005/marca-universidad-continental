'use client'

import React from 'react'

// Componente para generar JSON-LD estructurado para SEO
export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    "name": "UC LIVE: Punto de Partida",
    "description": "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Descubre tu vocación con expertos de la Universidad Continental.",
    "startDate": "2025-09-21T10:00:00-05:00",
    "endDate": "2025-09-21T18:00:00-05:00",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
    "location": {
      "@type": "VirtualLocation",
      "url": "https://www.continental.edu.pe/uc-live/"
    },
    "image": [
      "https://www.continental.edu.pe/images/img-logo-uclive-1.png"
    ],
    "organizer": {
      "@type": "Organization",
      "name": "Universidad Continental",
      "url": "https://www.continental.edu.pe"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "PEN",
      "availability": "https://schema.org/InStock",
      "url": "https://www.continental.edu.pe/uc-live/"
    },
    "performer": {
      "@type": "PerformingGroup",
      "name": "Docentes y especialistas de la Universidad Continental"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
