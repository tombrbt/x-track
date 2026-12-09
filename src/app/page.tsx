import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import KeyPoints from "@/components/KeyPoints";
import Features from "@/components/Features";
import Tablet from "@/components/Tablet";
// Section "Vos données" masquée pour l'instant (composant conservé) :
// import DataBox from "@/components/DataBox";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <KeyPoints />
        <Features />
        <Tablet />
        {/* <DataBox /> */}
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
