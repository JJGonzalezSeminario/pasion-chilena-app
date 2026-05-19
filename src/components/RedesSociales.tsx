import React from 'react';
import SectionTitle from './SectionTitle';
import SocialBadge from './SocialBadge';

const RedesSociales = () => {
  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado de la sección centrado */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <SectionTitle 
            title="Únete a nuestra comunidad digital" 
          />
          {/* Un margen negativo pequeño para acercar el subtítulo a la línea amarilla del título */}
          <p className="text-gray-600 text-lg mt-[-1rem]">
            Sigue cada ensayo, cada viaje y cada actuación en tiempo real. La fiesta no termina cuando baja el telón.
          </p>
        </div>

        {/* Tarjetas de Redes Sociales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <SocialBadge 
            platform="instagram"
            handle="@pasionchilenaenberlin"
            description="Fotos de trajes, videos entre bastidores y momentos únicos de nuestras actuaciones. ¡Síguenos y vive la magia con nosotros!"
            link="https://www.instagram.com/pasionchilenaenberlin/"
          />
          <SocialBadge 
            platform="facebook"
            handle="Pasión Chilena en Berlín"
            description="Eventos, convocatorias, noticias y toda la actualidad del grupo. La primera fuente de información para nuestra comunidad."
            link="https://www.facebook.com/PasionChilenaEnBerlin/?locale=de_DE"
          />
        </div>

        {/* Botón de Llamado a la Acción */}
        <div className="mt-16 text-center">
          <a href="https://www.instagram.com/pasionchilenaenberlin/" target="_blank" rel="noopener noreferrer">
            <button className="bg-[#D52B1E] hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg">
              Seguirnos en Instagram →
            </button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default RedesSociales;