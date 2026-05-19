import HeroSection from "@/components/HeroSection";
import QuienesSomos from "@/components/QuienesSomos";
import RedesSociales from "@/components/RedesSociales";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <QuienesSomos />
      <RedesSociales />
    </main>
  );
}