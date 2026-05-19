import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-[#D52B1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Columna 1: Identidad */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#D52B1E] rounded-full flex items-center justify-center text-white font-bold text-sm">
                PC
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Pasión Chilena
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Llevamos la alegría y los colores de Chile al corazón de Europa desde 2016.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/pasionchilenaenberlin/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D52B1E] hover:text-white transition-colors">
                📸
              </a>
              <a href="https://www.facebook.com/PasionChilenaEnBerlin/?locale=de_DE" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#D52B1E] hover:text-white transition-colors">
                👥
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navegación</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">Inicio</Link>
              </li>
              <li>
                <Link href="/multimedia" className="text-gray-400 hover:text-white transition-colors">Multimedia</Link>
              </li>
              <li>
                <Link href="/actualidad" className="text-gray-400 hover:text-white transition-colors">Actualidad</Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-400 hover:text-white transition-colors">Contacto</Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto Directo */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contacto Directo</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-[#D52B1E]">📧</span>
                <a href="mailto:pchilenaenberlin@gmail.com" className="hover:text-white transition-colors">
                  pchilenaenberlin@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#D52B1E]">📞</span>
                <span>[Tu Teléfono aquí]</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#D52B1E]">📍</span>
                <span>[Tu Dirección de Ensayo en Berlín]</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Línea divisoria y Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Pasión Chilena en Berlín. Todos los derechos reservados.</p>
          <p>Desarrollado con ❤️ en Berlín</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;