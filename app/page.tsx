import { EventHeader } from "@/components/event-header";
import HeroEvent from "@/components/hero-event";
import EventInfo from "@/components/event-info";
import EventServices from "@/components/event-services";
import PrizesSection from "@/components/prizes-section";
import FeaturedVideo from "@/components/featured-video";
import FaqSection from "@/components/faq-section";
import RegistrationForm from "@/components/registration-form";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <EventHeader />
      <HeroEvent />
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
