import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import ControlBand from "@/components/ControlBand";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import Team from "@/components/Team";
import Offices from "@/components/Offices";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Approach />
        <ControlBand />
        <Services />
        <Portfolio />
        <WhyUs />
        <Pricing />
        <Team />
        <Offices />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
