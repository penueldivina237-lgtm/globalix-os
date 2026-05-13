import React from 'react';

interface HeaderProps {
  title: string;
  className?: string;
  children?: React.ReactNode;
}

export default function Header({ title, className = '', children }: HeaderProps) {
  return (
    <header className={`flex items-center justify-between py-2 px-1 ${className}`}>
      <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
      {children}
    </header>
  );
}
