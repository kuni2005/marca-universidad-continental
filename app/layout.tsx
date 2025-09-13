import type { Metadata } from "next";
import './globals.css';

export const metadata: Metadata = {
  title: "UC LIVE: Punto de Partida | Universidad Continental",
  description: "Experiencia virtual gratuita para estudiantes que exploran su carrera. Únete a nosotros el 21 de septiembre de 2025.",
  keywords: "UC LIVE, Universidad Continental, orientación vocacional, carreras universitarias, evento virtual",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" style={{ scrollBehavior: 'smooth' }} suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
