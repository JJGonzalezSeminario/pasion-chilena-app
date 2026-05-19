import React from 'react';

interface EventCardProps {
  date: string;
  time: string;
  location: string;
  type: string;
  description: string;
}

const EventCard = ({ date, time, location, type, description }: EventCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row hover:shadow-xl transition-all duration-300 group">
      
      {/* Bloque de la Fecha (Rojo) */}
      <div className="bg-[#D52B1E] text-white p-8 flex flex-col justify-center items-center md:w-56 shrink-0 transition-colors group-hover:bg-red-700">
        <span className="text-sm font-bold uppercase tracking-widest mb-2 text-red-200">2026</span>
        <span className="text-3xl font-black text-center leading-tight">{date}</span>
      </div>
      
      {/* Detalles del Evento */}
      <div className="p-8 flex-grow flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-gray-500 mb-4">
          <span className="flex items-center gap-1.5">⏰ {time}</span>
          <span className="hidden md:inline text-gray-300">|</span>
          <span className="flex items-center gap-1.5">📍 {location}</span>
          <span className="hidden md:inline text-gray-300">|</span>
          <span className="flex items-center gap-1.5">🎭 {type}</span>
        </div>
        
        <p className="text-gray-700 text-lg mb-6">{description}</p>
        
        <div>
          <button className="text-[#D52B1E] font-bold hover:text-red-800 transition-colors flex items-center gap-1">
            Más información →
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;