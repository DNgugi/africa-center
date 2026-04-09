import React from 'react';
interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  imageSrc: string;
}
export function TestimonialCard({
  quote,
  name,
  title,
  imageSrc
}: TestimonialCardProps) {
  return <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4">
          <img src={imageSrc} alt={name} className="w-20 h-20 rounded-full object-cover" />
        </div>
        <blockquote className="text-gray-600 italic mb-4">"{quote}"</blockquote>
        <div>
          <h4 className="font-semibold text-gray-800">{name}</h4>
          <p className="text-gray-500 text-sm">{title}</p>
        </div>
      </div>
    </div>;
}