import React from 'react';
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import SocialBadge from "@/components/SocialBadge";

export default function ContactoPage() {
  return (
    <main>
      <PageHeader 
        title="Hablemos"
        subtitle="¿Quieres contratarnos, unirte al grupo o simplemente saludarnos? Estamos a un mensaje de distancia."
      />

      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Columna Izquierda: Información Directa */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Ponte en contacto</h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Si representas a un festival, una institución o quieres organizar un evento privado, escríbenos. También estamos siempre abiertos a recibir nuevos integrantes en nuestros ensayos en Berlín.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-[#D52B1E] text-2xl shrink-0">
                    📧
                  </div>
                  <div className="pt-1">
                    <h4 className="font-bold text-gray-900 text-lg">Email</h4>
                    <a href="mailto:pchilenaenberlin@gmail.com" className="text-gray-600 hover:text-[#D52B1E] transition-colors text-lg">
                      pchilenaenberlin@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-[#D52B1E] text-2xl shrink-0">
                    📍
                  </div>
                  <div className="pt-1">
                    <h4 className="font-bold text-gray-900 text-lg">Ubicación (Ensayos)</h4>
                    <p className="text-gray-600 text-lg">Berlín, Alemania</p>
                  </div>
                </div>
              </div>

              {/* Redes Sociales Recicladas */}
              <h3 className="text-xl font-bold text-gray-900 mb-6 border-t border-gray-100 pt-8">Síguenos en nuestras redes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SocialBadge 
                  platform="instagram"
                  handle="@pasionchilenaenberlin"
                  description="Fotos y videos"
                  link="https://www.instagram.com/pasionchilenaenberlin/"
                />
                <SocialBadge 
                  platform="facebook"
                  handle="Pasión Chilena"
                  description="Comunidad"
                  link="https://www.facebook.com/PasionChilenaEnBerlin/?locale=de_DE"
                />
              </div>
            </div>

            {/* Columna Derecha: Formulario */}
            {/* NOTA: El id="contrataciones" es crucial aquí, permite que los botones salten directo a esta parte */}
            <div id="contrataciones" className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm scroll-mt-32 h-fit">
              <div className="mb-8">
                <span className="inline-block bg-[#D52B1E] text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
                  Contrataciones y Consultas
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">Envíanos un mensaje</h3>
                <p className="text-gray-600 text-lg">Completa el formulario y te responderemos lo antes posible.</p>
              </div>

              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}