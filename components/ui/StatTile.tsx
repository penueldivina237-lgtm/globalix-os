import React from 'react';

interface StatTileProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  className?: string;
}

export default function StatTile({ icon, label, value, className = '' }: StatTileProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-gray-900/80 ${className}`}>
      <div className="text-2xl">{icon}</div>
      <div className="text-lg font-medium text-gray-200">{label}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}
