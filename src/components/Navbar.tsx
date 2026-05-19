"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo y Nombre */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Link href="/" className="flex items-center gap-3">
              {/* Círculo temporal para el logo */}
              <div className="w-10 h-10 bg-[#D52B1E] rounded-full flex items-center justify-center text-white font-bold text-sm">
                PC
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">
                Pasión Chilena
              </span>
            </Link>
          </div>

          {/* Enlaces (Desktop) */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-[#D52B1E] font-medium transition-colors">
              Inicio
            </Link>
            <Link href="/multimedia" className="text-gray-700 hover:text-[#D52B1E] font-medium transition-colors">
              Multimedia
            </Link>
            <Link href="/actualidad" className="text-gray-700 hover:text-[#D52B1E] font-medium transition-colors">
              Actualidad
            </Link>
            <Link href="/contacto" className="text-gray-700 hover:text-[#D52B1E] font-medium transition-colors">
              Contacto
            </Link>
          </div>

          {/* Botón CTA (Desktop) */}
          <div className="hidden md:flex items-center">
            <Link href="/contacto#contrataciones">
              <button className="bg-[#D52B1E] hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-colors shadow-md">
                Contrataciones
              </button>
            </Link>
          </div>

          {/* Botón Menú Hamburguesa (Mobile) */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-700 hover:text-[#D52B1E] focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable (Mobile) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg pb-4">
          <div className="px-4 pt-2 pb-3 space-y-2">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 font-medium hover:text-[#D52B1E] hover:bg-gray-50 rounded-md">
              Inicio
            </Link>
            <Link href="/multimedia" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 font-medium hover:text-[#D52B1E] hover:bg-gray-50 rounded-md">
              Multimedia
            </Link>
            <Link href="/actualidad" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 font-medium hover:text-[#D52B1E] hover:bg-gray-50 rounded-md">
              Actualidad
            </Link>
            <Link href="/contacto" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 font-medium hover:text-[#D52B1E] hover:bg-gray-50 rounded-md">
              Contacto
            </Link>
            <div className="pt-2">
              <Link href="/contacto#contrataciones" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-[#D52B1E] text-white px-6 py-3 rounded-md font-semibold text-center shadow-sm">
                  Contrataciones
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;