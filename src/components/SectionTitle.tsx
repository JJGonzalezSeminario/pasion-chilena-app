import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle }: SectionTitleProps) => {
  return (
    <div className="mb-10 text-left">
      {subtitle && (
        <span className="text-[#D52B1E] font-bold tracking-wider uppercase text-sm mb-2 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
        {title}
      </h2>
      <div className="h-1 w-20 bg-[#FFC300]"></div>
    </div>
  );
};

export default SectionTitle;