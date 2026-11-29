import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import Team from "@/components/Team";
import Offices from "@/components/Offices";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Approach />
        <Services />
        <Portfolio />
        <WhyUs />
        <Pricing />
        <Team />
        <Offices />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
