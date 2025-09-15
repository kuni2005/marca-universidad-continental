import type { Metadata } from "next";
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

// Configurar fuentes
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap'
});

export const metadata: Metadata = {
  title: "UC LIVE: Punto de Partida | Universidad Continental",
  description: "Experiencia virtual gratuita para estudiantes que exploran su carrera. Únete a nosotros el 21 de septiembre de 2025.",
  keywords: "UC LIVE, Universidad Continental, orientación vocacional, carreras universitarias, evento virtual",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark" style={{ scrollBehavior: 'smooth' }} suppressHydrationWarning>
      <head>
        {/* Preload custom fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Work Sans font */}
        <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={`min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-neue-plak ${inter.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}
