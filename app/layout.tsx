import type { Metadata } from "next";
import { Inter, Poppins } from 'next/font/google';
import { PrivacyPolicyProvider } from '@/components/privacy-policy-provider';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import './globals.css';
import './dark-force.css';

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
  description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025 y descubre tu vocación con expertos de la Universidad Continental.",
  keywords: "UC LIVE, Universidad Continental, orientación vocacional, carreras universitarias, evento virtual, educación superior, profesiones del futuro, talleres universitarios, conferencias educativas",
  authors: [{ name: "Universidad Continental" }],
  creator: "Universidad Continental",
  publisher: "Universidad Continental",
  formatDetection: {
    email: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.continental.edu.pe"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "https://www.continental.edu.pe/",
    title: "UC LIVE: Punto de Partida | Universidad Continental",
    description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025.",
    siteName: "Universidad Continental",
    images: [
      {
        url: "/images/img-logo-uclive-1.png",
        width: 800,
        height: 600,
        alt: "UC LIVE Universidad Continental",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UC LIVE: Punto de Partida | Universidad Continental",
    description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025.",
    images: ["/images/img-logo-uclive-1.png"],
    creator: "@U_Continental",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark" style={{ scrollBehavior: 'smooth', colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            // Forzar modo oscuro de manera más agresiva
            document.documentElement.classList.add('dark');
            document.body.classList.add('dark');
            localStorage.setItem('darkMode', 'true');
            
            // Aplicar estilos inline para forzar los colores oscuros
            document.documentElement.style.setProperty('--background', '10 10 10');
            document.documentElement.style.setProperty('--foreground', '240 240 240');
            document.documentElement.style.setProperty('color-scheme', 'dark');
          `
        }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/images/img-logo-uclive-1.png" type="image/png" sizes="32x32" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={`min-h-screen dark bg-gray-950 text-gray-100 font-neue-plak ${inter.variable} ${poppins.variable}`}>
        <PrivacyPolicyProvider>
          <ThemeToggle />
          {children}
        </PrivacyPolicyProvider>
      </body>
    </html>
  );
}
