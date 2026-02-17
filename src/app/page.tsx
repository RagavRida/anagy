import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "../components/HowItWorks";
import MarketVision from "../components/MarketVision";
import WhyElevenLabs from "../components/WhyElevenLabs";
import Traction from "../components/Traction";
import CTA from "../components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <MarketVision />
      <WhyElevenLabs />
      <Traction />
      <CTA />
      <Footer />
    </main>
  );
}
