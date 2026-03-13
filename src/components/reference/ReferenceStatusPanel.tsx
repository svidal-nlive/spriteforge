import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import { CharacterReference, MultiPoseReferenceSet } from '../../parser/PromptParser';

interface ReferenceStatusPanelProps {
  lockedReference: CharacterReference | MultiPoseReferenceSet | null;
  effectiveReferenceProfile: any;
  onUnlock: () => void;
}

export function ReferenceStatusPanel({ lockedReference, effectiveReferenceProfile, onUnlock }: ReferenceStatusPanelProps) {
  if (!lockedReference || !effectiveReferenceProfile) return null;

  return (
    <div className="flex flex-col gap-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-medium text-indigo-200">Locked Reference</span>
        </div>
        <button 
          onClick={onUnlock}
          className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20 transition-colors"
        >
          <Unlock className="w-3 h-3" />
          Unlock
        </button>
      </div>
      
      <div className="flex flex-col gap-1.5 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Type</span>
          <span className="text-xs font-medium text-indigo-200">
            {'poses' in lockedReference ? 'Multi-Pose Set' : 'Single Concept'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Silhouette</span>
          <span className="text-xs font-medium text-indigo-200 capitalize">{effectiveReferenceProfile.silhouetteType}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Build</span>
          <span className="text-xs font-medium text-indigo-200 capitalize">{effectiveReferenceProfile.bodyBuild}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Armor</span>
          <span className="text-xs font-medium text-indigo-200 capitalize">{effectiveReferenceProfile.armorWeight}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Weapon</span>
          <span className="text-xs font-medium text-indigo-200 capitalize">{effectiveReferenceProfile.weaponType}</span>
        </div>
        
        <div className="h-px bg-indigo-500/20 my-1" />
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-indigo-300/70">Palette</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full border border-zinc-800" style={{ backgroundColor: effectiveReferenceProfile.mainPalette }} title="Main" />
            <div className="w-3 h-3 rounded-full border border-zinc-800" style={{ backgroundColor: effectiveReferenceProfile.secondaryPalette }} title="Secondary" />
            <div className="w-3 h-3 rounded-full border border-zinc-800" style={{ backgroundColor: effectiveReferenceProfile.accentPalette }} title="Accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
