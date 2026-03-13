import React from 'react';
import { Section } from '../Section';
import { User, ChevronDown } from 'lucide-react';
import { ARCHETYPES } from '../../constants/constants';

interface CharacterSettingsPanelProps {
  characterName: string;
  setCharacterName: (name: string) => void;
  archetype: string;
  setArchetype: (archetype: string) => void;
  characterDescription: string;
  setCharacterDescription: (desc: string) => void;
}

export function CharacterSettingsPanel({
  characterName,
  setCharacterName,
  archetype,
  setArchetype,
  characterDescription,
  setCharacterDescription
}: CharacterSettingsPanelProps) {
  return (
    <Section title="Character" icon={User}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="charName" className="text-xs font-medium text-zinc-400">Name</label>
          <input
            id="charName"
            type="text"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="e.g. Cyber Knight"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="archetype" className="text-xs font-medium text-zinc-400">Character Archetype</label>
          <div className="relative">
            <select
              id="archetype"
              value={archetype}
              onChange={(e) => setArchetype(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="" disabled>Select Archetype...</option>
              {Object.keys(ARCHETYPES).map(arch => (
                <option key={arch} value={arch}>{arch}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="charDesc" className="text-xs font-medium text-zinc-400">Description</label>
          <textarea
            id="charDesc"
            value={characterDescription}
            onChange={(e) => setCharacterDescription(e.target.value)}
            placeholder="Describe the character's appearance, style, and vibe..."
            rows={4}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
          />
        </div>
      </div>
    </Section>
  );
}
