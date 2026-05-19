import React from 'react';
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import NewsCard from "@/components/NewsCard";
import EventCard from "@/components/EventCard";
import Link from 'next/link';

export default function ActualidadPage() {
  // Datos simulados para las noticias y talleres
  const noticias = [
    {
      type: 'convocatoria' as const,
      title: 'Buscamos nuevos integrantes — ¡Todas las edades y niveles!',
      content: '¿Sientes el llamado del folclore? Pasión Chilena en Berlín busca bailarines, músicos y personas entusiastas que quieran formar parte de una experiencia cultural única en Berlín. No es necesaria experiencia previa: ¡nosotros te enseñamos!',
      footerText: 'Abierta permanentemente'
    },
    {
      type: 'taller' as const,
      title: 'Taller de Cueca y Danzas de Chile',
      content: 'Aprende los pasos, la historia y el alma detrás de las danzas más representativas de Chile. Nuestros talleres destacan la historia y significado de los bailes, con un ambiente grupal ideal para principiantes y entusiastas.',
      footerText: 'Próximas fechas: Sábados'
    },
    {
      type: 'taller' as const,
      title: 'Introducción a la Música e Instrumentos Folclóricos',
      content: 'Bombo, guitarra, charango y quena. Descubre los instrumentos tradicionales que dan vida al folclore de Chile en talleres diseñados para conectar con nuestras raíces musicales desde cero.',
      footerText: 'Abierto al público general'
    }
  ];

  // Datos de los próximos shows (Configurados para este año 2026)
  const proximosShows = [
    {
      date: '24 MAY',
      time: '16:30 h',
      location: 'Berlín, Alemania',
      type: 'Festival Cultural',
      description: 'Presentación estelar de primavera. Llevaremos un repertorio lleno de energía, colores y danzas tradicionales para compartir con la comunidad internacional.'
    },
    {
      date: '18 SEP',
      time: '19:00 h',
      location: 'Berlín, Alemania',
      type: 'Fiestas Patrias',
      description: 'Nuestra gran celebración del año. Un espectáculo folclórico completo con música en vivo y bailes típicos de todas las zonas de Chile.'
    }
  ];

  return (
    <main>
      {/* Cabecera de la página */}
      <PageHeader 
        title="Todo lo que está pasando"
        subtitle="Convocatorias, talleres, shows y noticias del grupo. Mantente al día con nuestra comunidad."
      />

      {/* SECCIÓN 1: NEWS & TALLERES */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <SectionTitle 
              subtitle="Talleres & Convocatorias" 
              title="¿Quieres ser parte de la familia?" 
            />
            <p className="text-gray-600 text-lg mt-[-1rem]">
              Nuestros talleres están abiertos a todo el público, sin importar la edad, la nacionalidad ni el nivel de experiencia. Solo necesitas ganas de aprender, moverte y compartir.
            </p>
          </div>

          {/* Grilla de noticias */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {noticias.map((item, index) => (
              <NewsCard 
                key={index}
                type={item.type}
                title={item.title}
                content={item.content}
                footerText={item.footerText}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: SHOWS & AGENDA */}
      <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <SectionTitle 
              subtitle="Agenda & Shows" 
              title="Próximas actuaciones" 
            />
            <p className="text-gray-600 text-lg mt-[-1rem]">
              Llevamos nuestra propuesta a festivales, eventos culturales, celebraciones institucionales y escenarios de toda Europa. ¡Ven a bailar con nosotros!
            </p>
          </div>

          {/* Lista de shows próximos */}
          <div className="space-y-6 max-w-4xl mx-auto mb-20">
            {proximosShows.map((show, index) => (
              <EventCard 
                key={index}
                date={show.date}
                time={show.time}
                location={show.location}
                type={show.type}
                description={show.description}
              />
            ))}
          </div>

          {/* Bloque de Trayectoria Internacional Fija */}
          <div className="max-w-4xl mx-auto bg-white border border-gray-100 p-8 md:p-12 rounded-3xl shadow-sm text-center">
            <h3 className="text-2xl font-bold text-gray-950 mb-4">Un recorrido que habla por sí solo</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Pasión Chilena en Berlín ha pisado escenarios de toda Europa con la bandera del folclore chileno en alto. Hemos sido parte de eventos de referencia como el Festival "La Pelusona" en Berlín y el Carnaval de Lausana en Suiza, y hemos actuado en grandes festivales internacionales como el IFF Polka (CIOFF) y el 48 Is Pariglias en Cerdeña, Italia. Cada invitación es una confirmación de que nuestra cultura tiene un lugar ganado en el mapa europeo.
            </p>
            <Link href="/contacto">
              <button className="bg-[#D52B1E] hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold text-base transition-colors shadow-md">
                ¿Quieres invitarnos a tu festival? Escríbenos →
              </button>
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}