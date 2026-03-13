import React from 'react';

interface SectionProps {
  title: string;
  icon: React.ElementType;
  children?: React.ReactNode;
}

export function Section({ title, icon: Icon, children }: SectionProps) {
  return (
    <div className="flex flex-col border-b border-zinc-800/50 p-4">
      <div className="flex items-center gap-2 mb-3 text-zinc-400">
        <Icon className="w-4 h-4" />
        <h2 className="text-sm font-medium tracking-wide uppercase">{title}</h2>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
