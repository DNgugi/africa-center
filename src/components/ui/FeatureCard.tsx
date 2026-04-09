import React from 'react';
import { Link } from 'react-router-dom';
interface FeatureCardProps {
  title: string;
  description?: string;
  imageSrc: string;
  url: string;
  className?: string;
}
export function FeatureCard({
  title,
  description,
  imageSrc,
  url,
  className = ''
}: FeatureCardProps) {
  return <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      <Link to={url} className="block">
        <div className="aspect-video w-full overflow-hidden">
          <img src={imageSrc} alt={title} className="w-full h-full object-cover transition-transform hover:scale-105" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
          {description && <p className="text-gray-600 mb-4">{description}</p>}
          <span className="inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors">
            Learn More →
          </span>
        </div>
      </Link>
    </div>;
}