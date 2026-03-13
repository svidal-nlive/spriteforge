import React from 'react';
import { Section } from '../Section';
import { Settings, ChevronDown } from 'lucide-react';
import { PRESETS } from '../../constants/constants';

interface FormatSettingsPanelProps {
  generationMode: string;
  setGenerationMode: (mode: any) => void;
  premiumReferenceType: string;
  setPremiumReferenceType: (type: any) => void;
  preset: string;
  handlePresetChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  artStyle: string;
  setArtStyle: (style: string) => void;
  spriteSize: string;
  setSpriteSize: (size: string) => void;
  directionMode: string;
  setDirectionMode: (mode: string) => void;
}

export function FormatSettingsPanel({
  generationMode,
  setGenerationMode,
  premiumReferenceType,
  setPremiumReferenceType,
  preset,
  handlePresetChange,
  artStyle,
  setArtStyle,
  spriteSize,
  setSpriteSize,
  directionMode,
  setDirectionMode
}: FormatSettingsPanelProps) {
  return (
    <Section title="Format" icon={Settings}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="generationMode" className="text-xs font-medium text-zinc-400">Generation Mode</label>
          <div className="relative">
            <select
              id="generationMode"
              value={generationMode}
              onChange={(e) => setGenerationMode(e.target.value)}
              className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-md pl-3 pr-8 py-2 text-sm text-indigo-200 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="Procedural">Procedural Sprite Generation</option>
              <option value="Premium">Premium Character Concept</option>
            </select>
            <ChevronDown className="w-4 h-4 text-indigo-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {generationMode === 'Premium' && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="premiumReferenceType" className="text-xs font-medium text-zinc-400">Reference Type</label>
            <div className="relative">
              <select
                id="premiumReferenceType"
                value={premiumReferenceType}
                onChange={(e) => setPremiumReferenceType(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
              >
                <option value="Single Concept">Single Concept</option>
                <option value="Multi-Pose Reference Set">Multi-Pose Reference Set</option>
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="preset" className="text-xs font-medium text-zinc-400">Preset</label>
          <div className="relative">
            <select
              id="preset"
              value={preset}
              onChange={handlePresetChange}
              className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-md pl-3 pr-8 py-2 text-sm text-indigo-200 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              {PRESETS.map(p => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-indigo-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="artStyle" className="text-xs font-medium text-zinc-400">Art Style</label>
          <div className="relative">
            <select
              id="artStyle"
              value={artStyle}
              onChange={(e) => setArtStyle(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="Pixel Art (Retro)">Pixel Art (Retro)</option>
              <option value="Pixel Art (Modern)">Pixel Art (Modern)</option>
              <option value="Vector / Flat">Vector / Flat</option>
              <option value="Hand-Drawn">Hand-Drawn</option>
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <label htmlFor="spriteSize" className="text-xs font-medium text-zinc-400">Sprite Size</label>
          <div className="relative">
            <select
              id="spriteSize"
              value={spriteSize}
              onChange={(e) => setSpriteSize(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="16x16">16x16</option>
              <option value="32x32">32x32</option>
              <option value="64x64">64x64</option>
              <option value="128x128">128x128</option>
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="directionMode" className="text-xs font-medium text-zinc-400">Direction Mode</label>
          <div className="relative">
            <select
              id="directionMode"
              value={directionMode}
              onChange={(e) => setDirectionMode(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              <option value="Side-Scroller (1-Dir)">Side-Scroller (1-Dir)</option>
              <option value="Side-Scroller (2-Dir)">Side-Scroller (2-Dir)</option>
              <option value="Top-Down (4-Dir)">Top-Down (4-Dir)</option>
              <option value="Isometric (8-Dir)">Isometric (8-Dir)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>
    </Section>
  );
}
