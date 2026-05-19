import React from 'react';

interface NewsCardProps {
  type: 'taller' | 'convocatoria';
  title: string;
  content: string;
  footerText: string;
}

const NewsCard = ({ type, title, content, footerText }: NewsCardProps) => {
  const isTaller = type === 'taller';

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-xl transition-all duration-300">
      <div className="mb-6">
        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
          isTaller ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
        }`}>
          {isTaller ? '🟡 Taller' : '🟢 Convocatoria Abierta'}
        </span>
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{title}</h3>
      <p className="text-gray-600 flex-grow mb-8 leading-relaxed">{content}</p>
      
      <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-sm">
        <span className="font-semibold text-gray-500">{footerText}</span>
        <button className="text-[#D52B1E] font-bold hover:text-red-800 transition-colors group flex items-center gap-1">
          Ver más 
          <span className="transform group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default NewsCard;