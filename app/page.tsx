import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/sections/Statement";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Credentials from "@/components/sections/Credentials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import ScrollVelocitySkew from "@/components/ScrollVelocitySkew";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <Skills />
        <Services />
        <Process />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <ScrollVelocitySkew />
    </>
  );
}