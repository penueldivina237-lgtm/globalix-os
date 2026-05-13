"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/navigation";

export default function BottomNav() {
  const pathname = usePathname();


  const tabs = [
    { name: "Home", href: ROUTES.home },
    { name: "Services", href: ROUTES.services },
    { name: "Projects", href: ROUTES.projects },
    { name: "Messages", href: ROUTES.messages },
    { name: "Settings", href: ROUTES.settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/10 flex justify-around py-3">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`text-sm ${
            pathname === tab.href ? "text-yellow-400" : "text-gray-400"
          }`}
        >
          {tab.name}
        </Link>
      ))}
    </div>
  );
}
