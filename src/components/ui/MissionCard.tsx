import React from 'react';
import { Link } from 'react-router-dom';
interface MissionCardProps {
  title: string;
  description: string;
  url: string;
  className?: string;
}
export function MissionCard({
  title,
  description,
  url,
  className = ''
}: MissionCardProps) {
  return <div className={`bg-white p-6 rounded-lg shadow-md ${className}`}>
      <h3 className="text-xl font-bold mb-3 text-blue-700">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link to={url} className="inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors">
        Learn more →
      </Link>
    </div>;
}