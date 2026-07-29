import TravelAuraHero from "@/components/TravelAuraHero";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import TopSeasonSection from "@/components/TopSeasonSection";
import FinalSection from "@/components/FinalSection";

export default function Home() {
  return (
    <main>
      <TravelAuraHero />
      <div
        aria-hidden="true"
        style={{ height: "clamp(160px, 19vh, 220px)", background: "#ffffff" }}
      />
      <AboutSection />
      <ProductsSection />
      <TopSeasonSection />
      <FinalSection />
    </main>
  );
}
