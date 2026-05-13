import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl shadow-md p-4 ${className}`}>
      {children}
    </div>
  );
}
