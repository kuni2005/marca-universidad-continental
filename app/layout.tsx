import type { Metadata } from "next";
import { Inter, Poppins } from 'next/font/google';
import { PrivacyPolicyProvider } from '@/components/privacy-policy-provider';
import './globals.css';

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
  title: "UC LIVE: Punto de Partida | Universidad Continental 2025",
  description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025 y descubre tu vocación con expertos de la Universidad Continental. Evento online con talleres interactivos y orientación personalizada.",
  keywords: "UC LIVE, Universidad Continental, orientación vocacional, carreras universitarias, evento virtual, educación superior, profesiones del futuro, talleres universitarios, conferencias educativas, orientación profesional, Perú, educación 2025",
  authors: [{ name: "Universidad Continental", url: "https://www.continental.edu.pe" }],
  creator: "Universidad Continental",
  publisher: "Universidad Continental",
  category: "Educación superior",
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
    url: "https://www.continental.edu.pe/uc-live/",
    title: "UC LIVE: Punto de Partida | Universidad Continental 2025",
    description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025. Talleres, orientación vocacional y mucho más.",
    siteName: "Universidad Continental",
    images: [
      {
        url: "/images/img-logo-uclive-1.png",
        width: 1200,
        height: 630,
        alt: "UC LIVE Universidad Continental 2025",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@U_Continental",
    title: "UC LIVE: Punto de Partida | Universidad Continental 2025",
    description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025. #UCLive #EducaciónSuperior",
    images: ["/images/img-logo-uclive-1.png"],
    creator: "@U_Continental",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" style={{ scrollBehavior: 'smooth', colorScheme: 'dark', overscrollBehavior: 'none' }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            // Ya no necesitamos forzar el modo oscuro, los estilos serán aplicados directamente
            localStorage.setItem('theme', 'custom-dark');
          `
        }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/images/img-favicon.png" type="image/png" sizes="any" />
        <link rel="icon" href="/images/img-favicon.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/images/img-favicon.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/images/img-favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="theme-color" content="#b93afc" />
        <meta name="msapplication-TileColor" content="transparent" />
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
      </head>
      <body className={`min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-gray-100 font-neue-plak overflow-x-hidden ${inter.variable} ${poppins.variable}`}>
        <PrivacyPolicyProvider>
          {children}
        </PrivacyPolicyProvider>
      </body>
    </html>
  );
}
