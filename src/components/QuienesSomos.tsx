import React from 'react';
import SectionTitle from './SectionTitle';
import MilestoneBadge from './MilestoneBadge';
import Link from 'next/link';

const QuienesSomos = () => {
  const milestones = [
    {
      icon: "🏛️",
      year: "2018",
      title: "Reconocimiento del Senado",
      description: "Nuestro trabajo en Europa fue reconocido oficialmente por el Senado de la República de Chile como embajadores culturales."
    },
    {
      icon: "🥇",
      year: "2019",
      title: "1.er Lugar en Mallorca",
      description: "Conquistamos el primer puesto en el escenario internacional de Mallorca, validando nuestra propuesta artística ante jurados de toda Europa."
    },
    {
      icon: "✈️",
      year: "2024",
      title: "Gira Internacional",
      description: "Llevamos el folclore chileno a nuevos públicos en festivales internacionales, consolidando nuestro nombre como referentes del continente."
    },
    {
      icon: "🌍",
      year: "2025",
      title: "En expansión",
      description: "Nuevas fechas en festivales como La Pelusona en Berlín y el Carnaval en Lausana, Suiza. Nuestra agenda sigue creciendo."
    }
  ];

  return (
    <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Columna de Texto */}
          <div>
            <SectionTitle 
              subtitle="Nuestra Historia" 
              title="Más que un grupo, somos una familia multicultural" 
            />
            
            <div className="space-y-6 text-gray-600 text-lg">
              <p>
                Pasión Chilena en Berlín nació en 2016 con una misión tan sencilla como poderosa: mantener viva la herencia cultural chilena en el corazón de Europa[cite: 7, 10, 11, 12]. Lo que comenzó como un pequeño círculo de bailarines apasionados se convirtió en una agrupación de referencia internacional, con integrantes de múltiples nacionalidades que comparten el amor por las danzas, los trajes y la música tradicional de Chile.
              </p>
              <p>
                Somos mucho más que un grupo folclórico: somos un puente entre culturas, un espacio de comunidad y pertenencia para quienes viven lejos de casa, y un espectáculo vibrante que lleva alegría allá donde actuamos.
              </p>
            </div>

            <div className="mt-10">
              <Link href="/actualidad">
                <button className="text-[#D52B1E] font-semibold flex items-center gap-2 hover:text-red-800 transition-colors group">
                  Conoce nuestra agenda 
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </Link>
            </div>
          </div>

          {/* Columna de Hitos (Tarjetas) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {milestones.map((milestone, index) => (
              <MilestoneBadge 
                key={index}
                icon={milestone.icon}
                year={milestone.year}
                title={milestone.title}
                description={milestone.description}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuienesSomos;