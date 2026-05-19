import PageHeader from "@/components/PageHeader";
import VideoSection from "@/components/VideoSection";
import GaleriaFotos from "@/components/GaleriaFotos";

export default function MultimediaPage() {
  return (
    <main>
      <PageHeader 
        title="Siente la energía en cada imagen"
        subtitle="Aquí no hay palabras suficientes. Solo mira, escucha y déjate llevar."
      />
      <VideoSection />
      <GaleriaFotos />
    </main>
  );
}