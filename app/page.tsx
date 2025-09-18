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
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UC LIVE: Punto de Partida | Universidad Continental",
  description: "Experiencia virtual gratuita para estudiantes que exploran su futuro profesional. Únete a nosotros el 21 de septiembre de 2025.",
  keywords: "UC LIVE, orientación vocacional, evento virtual educativo, Universidad Continental, carreras universitarias",
};

export default function Home() {
  // Target date: October 9, 2025
  const targetDate = new Date('2025-10-09T00:00:00')
  
  return (
    <>
      <EventHeader />
      <HeroEvent />
      <div className="bg-gradient-to-b from-[#0f172a] via-[#0f172a] to-[#0f1729]">
        <div className="container mx-auto px-4 py-16">
          <CountdownTimer targetDate={targetDate} />
        </div>
      </div>
      <EventInfo />
      <EventServices />
      <PrizesSection />
      <FeaturedVideo />
      <FaqSection />
      <RegistrationForm />
      <Footer />
    </>
  );
}
