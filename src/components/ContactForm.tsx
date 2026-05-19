"use client";

import React from 'react';

const ContactForm = () => {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nombre completo</label>
          <input 
            type="text" 
            id="name" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#D52B1E] focus:border-transparent outline-none transition-all bg-white" 
            placeholder="Tu nombre o institución" 
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Correo electrónico</label>
          <input 
            type="email" 
            id="email" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#D52B1E] focus:border-transparent outline-none transition-all bg-white" 
            placeholder="tucorreo@ejemplo.com" 
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Asunto</label>
        <select 
          id="subject" 
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#D52B1E] focus:border-transparent outline-none transition-all bg-white text-gray-700"
        >
          <option>Contratación para evento / festival</option>
          <option>Información sobre talleres</option>
          <option>Quiero unirme al grupo</option>
          <option>Otra consulta</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
        <textarea 
          id="message" 
          rows={5} 
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#D52B1E] focus:border-transparent outline-none transition-all resize-none bg-white" 
          placeholder="Cuéntanos los detalles de tu evento o consulta..."
        ></textarea>
      </div>
      <button 
        type="submit" 
        className="w-full bg-[#D52B1E] hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors shadow-md text-lg"
      >
        Enviar mensaje
      </button>
    </form>
  );
};

export default ContactForm;