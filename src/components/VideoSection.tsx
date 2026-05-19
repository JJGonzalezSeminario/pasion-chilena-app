import React from 'react';
import SectionTitle from './SectionTitle';
import Link from 'next/link';

const VideoSection = () => {
  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Título de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <SectionTitle 
            subtitle="En Vivo"
            title="Así suena y se ve Pasión Chilena en Berlín" 
          />
        </div>

        {/* Contenedor del Video (Responsivo) */}
        <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video relative mb-12 border-4 border-gray-100">
          <iframe 
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/5U2mP7qHwG0?si=L427R8G8Xp_6X0l-" 
            title="YouTube video player" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </div>

        {/* Textos descriptivos */}
        <div className="max-w-3xl mx-auto text-center space-y-6 text-gray-600 text-lg mb-12">
          <p>
            Nada transmite mejor quiénes somos que vernos en acción. Este video captura la esencia de nuestro espectáculo: los trajes bordados a mano, los ritmos que aceleran el pulso, los pies que no pueden quedarse quietos y el público que inevitablemente se convierte en parte del show.
          </p>
          <p className="text-sm text-gray-500 italic px-8">
            "Cada actuación es irrepetible. Nuestros bailarines y músicos se entregan en escena con una energía que trasciende el idioma y las fronteras culturales."
          </p>
        </div>

        {/* Botón CTA */}
        <div className="text-center">
          <Link href="/contacto#contrataciones">
            <button className="bg-[#D52B1E] hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg">
              📅 Llévanos a tu evento →
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default VideoSection;