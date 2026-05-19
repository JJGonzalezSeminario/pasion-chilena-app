import React from 'react';

interface PhotoCardProps {
  src: string;
  alt: string;
  description: string;
}

const PhotoCard = ({ src, alt, description }: PhotoCardProps) => {
  return (
    <div className="relative group overflow-hidden rounded-xl shadow-sm cursor-pointer aspect-square bg-gray-200">
      {/* Imagen (Usamos la etiqueta img por ahora para facilitar las pruebas) */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Overlay oscuro y texto que aparece al hacer hover */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <p className="text-white font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default PhotoCard;