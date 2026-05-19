import React from 'react';

interface SocialBadgeProps {
  platform: 'instagram' | 'facebook';
  handle: string;
  description: string;
  link: string;
}

const SocialBadge = ({ platform, handle, description, link }: SocialBadgeProps) => {
  const isInsta = platform === 'instagram';
  
  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1"
    >
      <div className="flex items-center gap-4 mb-4">
        {/* Ícono dinámico según la red social */}
        <div className={`w-14 h-14 flex items-center justify-center rounded-full text-white text-2xl shadow-sm ${
          isInsta 
            ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600' 
            : 'bg-blue-600'
        }`}>
          {isInsta ? '📸' : '👥'}
        </div>
        <h3 className="font-bold text-gray-900 text-xl group-hover:text-[#D52B1E] transition-colors">
          {handle}
        </h3>
      </div>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </a>
  );
};

export default SocialBadge;