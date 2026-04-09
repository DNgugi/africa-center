import React from 'react';
interface ValueCardProps {
  title: string;
  description: string;
}
export function ValueCard({
  title,
  description
}: ValueCardProps) {
  return <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h3 className="text-xl font-semibold mb-3 text-blue-700">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>;
}