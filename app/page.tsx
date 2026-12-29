import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import EnterpriseAI from "@/components/sections/EnterpriseAI";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import ScrollVelocitySkew from "@/components/ScrollVelocitySkew";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <EnterpriseAI />
        <Contact />
      </main>
      <Footer />
      <ScrollVelocitySkew />
    </>
  );
}
