import HeroSection from "@/components/hero-section";
import ProblemSolution from "@/components/problem-solution";
import HowItWorks from "@/components/how-it-works";
import Benefits from "@/components/benefits";
import UseCases from "@/components/use-cases";
import SocialProof from "@/components/social-proof";
import Pricing from "@/components/pricing";
import FinalCTA from "@/components/final-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSolution />
      <HowItWorks />
      <Benefits />
      <UseCases />
      <SocialProof />
      <Pricing />
      <FinalCTA />
    </>
  );
}
