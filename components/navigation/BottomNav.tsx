"use client";
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { ROUTES } from "@/lib/navigation";

const navItems = [
  { label: 'Home', icon: '🏠', href: ROUTES.home },
  { label: 'Services', icon: '🛠️', href: ROUTES.services },
  { label: 'Projects', icon: '📁', href: ROUTES.projects },
  { label: 'Messages', icon: '💬', href: ROUTES.messages },
  { label: 'Settings', icon: '⚙️', href: ROUTES.settings },
];

export const BottomNav: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-gray-950/95 to-gray-900/90 border-t border-gray-800 flex justify-around items-center h-16 shadow-2xl">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <button
            key={item.href}
            onClick={() => router.push(item.href)}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors px-2 py-1 rounded-xl ${active ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}
            aria-label={item.label}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
};
