import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import NextMatch from "./components/NextMatch";
import Actualite from "./components/Actualite";
import MerchSection from "./components/MerchSection";
import SponsorSection from "./components/SponsorSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroCarousel />
        <NextMatch />
        <Actualite />
        <MerchSection />
        <SponsorSection />
      </main>
    </div>
  );
}
