import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Partners from "@/components/Partners";
import Programme from "@/components/Programme";
import RegisterSection from "@/components/RegisterSection";
import Speakers from "@/components/Speakers";
import Stats from "@/components/Stats";
import Themes from "@/components/Themes";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Themes />
        <Programme />
        <Speakers />
        <Partners />
        <RegisterSection />
      </main>
      <Footer />
    </>
  );
}
