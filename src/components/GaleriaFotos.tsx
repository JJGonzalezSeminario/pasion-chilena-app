import React from 'react';
import SectionTitle from './SectionTitle';
import PhotoCard from './PhotoCard';

const GaleriaFotos = () => {
  // Arreglo de fotos temporales. Luego las reemplazaremos por las reales de la agrupación.
  const fotos = [
    { id: 1, src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop", alt: "Danza 1", description: "Trajes típicos de nuestras danzas" },
    { id: 2, src: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=800&auto=format&fit=crop", alt: "Danza 2", description: "Presentación en vivo en Berlín" },
    { id: 3, src: "https://images.unsplash.com/photo-1533174000255-a63b2f8087bd?q=80&w=800&auto=format&fit=crop", alt: "Danza 3", description: "Llevando el folclore a toda Europa" },
    { id: 4, src: "https://images.unsplash.com/photo-1508215885820-4585e56135c8?q=80&w=800&auto=format&fit=crop", alt: "Danza 4", description: "Nuestra familia multicultural" },
    { id: 5, src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop", alt: "Danza 5", description: "Talleres y ensayos semanales" },
    { id: 6, src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop", alt: "Danza 6", description: "Energía vibrante en el escenario" },
  ];

  return (
    <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado de la galería */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <SectionTitle 
            subtitle="Galería" 
            title="Un carnaval de colores, culturas y movimiento" 
          />
          <p className="text-gray-600 text-lg mt-[-1rem]">
            Cada fotografía cuenta una historia. Explora nuestra galería y descubre la riqueza visual de la cultura folclórica chilena y la diversidad de nuestros trajes.
          </p>
        </div>

        {/* Grilla de Fotos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {fotos.map((foto) => (
            <PhotoCard 
              key={foto.id} 
              src={foto.src} 
              alt={foto.alt} 
              description={foto.description} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default GaleriaFotos;