import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Banquet from "@/components/Banquet";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Menu />
        <Banquet />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
