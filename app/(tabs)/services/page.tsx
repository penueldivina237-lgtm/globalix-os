
import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    desc: 'Modern websites for businesses',
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    desc: 'iOS & Android applications',
  },
  {
    icon: '📢',
    title: 'Digital Ads',
    desc: 'Marketing campaigns that bring customers',
  },
  {
    icon: '🤖',
    title: 'AI Solutions',
    desc: 'Automation and AI tools for businesses',
  },
];

function ServicesHeader() {
  return (
    <div className="mb-2">
      <h2 className="text-2xl font-bold text-white">Services</h2>
      <div className="text-gray-400 text-sm mt-1">Select a service to get started</div>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <Card className="flex items-center gap-4 p-4 mb-2">
      <span className="text-3xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-lg font-semibold text-white truncate">{title}</div>
        <div className="text-gray-400 text-xs truncate">{desc}</div>
      </div>
      <Button className="w-auto px-4 py-2 text-sm" aria-label={`Request ${title}`}>Request</Button>
    </Card>
  );
}

function ServicesList() {
  return (
    <div className="flex flex-col gap-3 mt-2">
      {services.map((service) => (
        <ServiceCard key={service.title} {...service} />
      ))}
    </div>
  );
}

// Optional: Minimal recommended section (mock)
function Recommended() {
  return (
    <div className="mt-6">
      <div className="text-gray-400 text-xs font-semibold mb-2 px-1">Recommended for you</div>
      <Card className="flex items-center gap-3 p-3">
        <span className="text-xl">🤖</span>
        <span className="text-gray-200 text-sm">AI Solutions can automate your workflow</span>
      </Card>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-2">
      <ServicesHeader />
      <ServicesList />
      <Recommended />
    </div>
  );
}
