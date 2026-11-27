import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Research from "@/components/Research";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

// The overview: who, the proof and the voice on the first screen, then one card per piece of work (each
// opening its own page with the evidence, newest first), the paper, and the rest.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Research />
        <Achievements />
        <Skills />
        <Education />
      </main>
      <Footer />
    </>
  );
}
