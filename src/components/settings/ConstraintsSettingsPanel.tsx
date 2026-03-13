import React from 'react';
import { Section } from '../Section';
import { SlidersHorizontal, Lock, Unlock } from 'lucide-react';

interface ConstraintsSettingsPanelProps {
  constraints: {
    seed: boolean;
    costume: boolean;
    silhouette: boolean;
  };
  toggleConstraint: (key: 'seed' | 'costume' | 'silhouette') => void;
}

export function ConstraintsSettingsPanel({ constraints, toggleConstraint }: ConstraintsSettingsPanelProps) {
  return (
    <Section title="Constraints" icon={SlidersHorizontal}>
      <div className="flex flex-col gap-3">
        <button
          onClick={() => toggleConstraint('seed')}
          className={`flex items-center justify-between px-3 py-2.5 rounded-md border text-sm transition-colors ${
            constraints.seed 
              ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-200' 
              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
          }`}
        >
          <span className="font-medium">Lock Seed</span>
          {constraints.seed ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
        </button>

        <button
          onClick={() => toggleConstraint('costume')}
          className={`flex items-center justify-between px-3 py-2.5 rounded-md border text-sm transition-colors ${
            constraints.costume 
              ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-200' 
              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
          }`}
        >
          <span className="font-medium">Lock Costume</span>
          {constraints.costume ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
        </button>

        <button
          onClick={() => toggleConstraint('silhouette')}
          className={`flex items-center justify-between px-3 py-2.5 rounded-md border text-sm transition-colors ${
            constraints.silhouette 
              ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-200' 
              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
          }`}
        >
          <span className="font-medium">Lock Silhouette</span>
          {constraints.silhouette ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
        </button>
      </div>
    </Section>
  );
}
