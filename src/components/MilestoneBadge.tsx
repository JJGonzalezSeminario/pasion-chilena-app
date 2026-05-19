import React from 'react';

interface MilestoneBadgeProps {
  icon: string;
  year: string;
  title: string;
  description: string;
}

const MilestoneBadge = ({ icon, year, title, description }: MilestoneBadgeProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-1">
            <span className="text-[#D52B1E]">{year}</span> — {title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MilestoneBadge;