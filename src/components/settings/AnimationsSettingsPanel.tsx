import React from 'react';
import { Section } from '../Section';
import { Layers } from 'lucide-react';

interface AnimationsSettingsPanelProps {
  animations: { name: string; enabled: boolean; frames: number }[];
  toggleAnimation: (index: number) => void;
  updateAnimationFrames: (index: number, frames: number) => void;
}

export function AnimationsSettingsPanel({ animations, toggleAnimation, updateAnimationFrames }: AnimationsSettingsPanelProps) {
  return (
    <Section title="Animations" icon={Layers}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1 mb-1">
          <span className="text-xs font-medium text-zinc-400">State</span>
          <span className="text-xs font-medium text-zinc-400">Frames</span>
        </div>
        {animations.map((anim, index) => (
          <div key={anim.name} className="flex items-center justify-between group">
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={anim.enabled}
                  onChange={() => toggleAnimation(index)}
                  className="peer sr-only"
                />
                <div className="w-4 h-4 border border-zinc-700 rounded bg-zinc-950 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-colors" />
                <svg
                  className={`absolute w-3 h-3 text-white pointer-events-none transition-opacity ${anim.enabled ? 'opacity-100' : 'opacity-0'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className={`text-sm transition-colors ${anim.enabled ? 'text-zinc-100' : 'text-zinc-500'}`}>
                {anim.name}
              </span>
            </label>
            
            {anim.enabled ? (
              <input
                type="number"
                min="1"
                max="64"
                value={anim.frames}
                onChange={(e) => updateAnimationFrames(index, parseInt(e.target.value) || 1)}
                className="w-16 bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-100 text-center focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            ) : (
              <div className="w-16 text-center text-xs text-zinc-700">-</div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
