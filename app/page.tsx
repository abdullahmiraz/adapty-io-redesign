import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Benefits from "@/components/sections/Benefits";
import SDKShowcase from "@/components/sections/SDKShowcase";
import UseCases from "@/components/sections/UseCases";
import Integrations from "@/components/sections/Integrations";
import Testimonials from "@/components/sections/Testimonials";
import TrustBadges from "@/components/sections/TrustBadges";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Stats />
      <Benefits />
      <SDKShowcase />
      <UseCases />
      <Integrations />
      <Testimonials />
      <TrustBadges />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
