import React from 'react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
      {/* Fondo con imagen y overlay oscuro */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          // Imagen temporal de muestra. Luego pondremos una de Pasión Chilena.
          backgroundImage: "url('https://images.unsplash.com/photo-1533174000255-a63b2f8087bd?q=80&w=2000&auto=format&fit=crop')", 
        }}
      >
        {/* Este div oscuro ayuda a que el texto blanco se lea perfectamente */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Contenido (Textos y Botones) */}
      <div className="relative z-10 max-w-4xl mx-auto mt-16">
        
        {/* Supratítulo */}
        <span className="text-[#FFC300] font-bold tracking-wider uppercase text-sm md:text-base mb-4 block">
          Folclore Chileno · Berlín, Alemania
        </span>
        
        {/* Título Principal */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Donde los colores de Chile bailan al ritmo de Europa
        </h1>
        
        {/* Subtítulo */}
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Somos una agrupación multicultural que lleva la alegría, los trajes y la música del folclore chileno a los escenarios de Alemania y el mundo. Desde 2016, bailando con el corazón.
        </p>
        
        {/* Botones de Acción (CTAs) */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="/contacto#contrataciones">
            <button className="bg-[#D52B1E] hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold text-lg transition-colors shadow-lg w-full sm:w-auto flex items-center justify-center gap-2">
              🎉 Contrátanos para tu evento
            </button>
          </Link>
          <Link href="/actualidad">
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg w-full sm:w-auto">
              Ver nuestros shows →
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;