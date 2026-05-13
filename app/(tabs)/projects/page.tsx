
import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const projects = [
  {
    name: 'Website Redesign',
    service: 'Web Development',
    status: 'Active',
    progress: 0.7,
    lastUpdate: '2 days ago',
  },
  {
    name: 'Mobile App Launch',
    service: 'Mobile Apps',
    status: 'In Progress',
    progress: 0.45,
    lastUpdate: '5 hours ago',
  },
];

const completedProjects = [
  {
    name: 'AI Chatbot',
    service: 'AI Solutions',
    status: 'Completed',
    progress: 1,
    lastUpdate: '1 week ago',
  },
];

function StatusBadge({ status }: { status: string }) {
  const color =
    status === 'Completed'
      ? 'bg-green-600 text-white'
      : status === 'In Progress'
      ? 'bg-yellow-600 text-white'
      : 'bg-indigo-700 text-white';
  return (
    <span className={`text-xs px-2 py-1 rounded-xl font-medium ${color}`}>{status}</span>
  );
}

function ProgressBar({ progress, status }: { progress: number; status: string }) {
  const barColor = status === 'Completed' ? 'bg-green-500' : 'bg-indigo-500';
  return (
    <div className="w-full h-2 bg-gray-800 rounded-xl overflow-hidden">
      <div
        className={`h-2 rounded-xl transition-all duration-300 ${barColor}`}
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
    </div>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  return (
    <Card className="flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-white truncate">{project.name}</span>
        <StatusBadge status={project.status} />
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span>{project.service}</span>
      </div>
      <ProgressBar progress={project.progress} status={project.status} />
      <div className="text-xs text-gray-500 mt-1">Last update: {project.lastUpdate}</div>
    </Card>
  );
}

function ProjectsList({ items }: { items: typeof projects }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </div>
  );
}

function CompletedProjects({ items }: { items: typeof completedProjects }) {
  if (!items.length) return null;
  return (
    <div className="mt-6">
      <div className="text-gray-400 text-xs font-semibold mb-2 px-1">Completed Projects</div>
      <div className="flex flex-col gap-3">
        {items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="text-gray-400 text-lg">No active projects yet</div>
      <Button variant="primary">Book a Service</Button>
    </div>
  );
}

export default function ProjectsPage() {
  const hasProjects = projects.length > 0;
  return (
    <div className="flex flex-col gap-4">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <div className="text-gray-400 text-sm mt-1">Track your active work</div>
      </div>
      {hasProjects ? (
        <>
          <ProjectsList items={projects} />
          <CompletedProjects items={completedProjects} />
        </>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
