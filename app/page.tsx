import { EventHeader } from "@/components/event-header";
import HeroEvent from "@/components/hero-event";
import EventInfo from "@/components/event-info";
import EventServices from "@/components/event-services";
import PrizesSection from "@/components/prizes-section";
import FeaturedVideo from "@/components/featured-video";
import FaqSection from "@/components/faq-section";
import RegistrationForm from "@/components/registration-form";
import Footer from "@/components/footer";
import CountdownTimer from "@/components/countdown-timer";
import JsonLd from "@/components/json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UC LIVE: Punto de Partida | Universidad Continental 2025",
  description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025. Talleres interactivos, charlas con expertos y orientación vocacional personalizada.",
  keywords: "UC LIVE, orientación vocacional, evento virtual educativo, Universidad Continental, carreras universitarias, educación superior Perú, talleres universitarios, futuro profesional, carreras del futuro",
  alternates: {
    canonical: "https://www.continental.edu.pe/uc-live/",
  },
};

export default function Home() {
  // Target date: October 9, 2025
  const targetDate = new Date('2025-10-09T00:00:00')
  
  return (
    <>
      <JsonLd />
      <EventHeader />
      <HeroEvent />
      <CountdownTimer targetDate={targetDate} />
      <EventInfo />
      <EventServices />
      <PrizesSection />
      {/* <FeaturedVideo /> PROXIMO VIDEO */}
      <FaqSection />
      <RegistrationForm />
      <Footer />
    </>
  );
}
