import React from 'react';
import { Section } from '../Section';
import { FileJson } from 'lucide-react';
import { ReferenceStatusPanel } from './ReferenceStatusPanel';
import { CharacterReference, MultiPoseReferenceSet } from '../../parser/PromptParser';

interface GenerationDetailsPanelProps {
  mockSheet: any[] | null;
  premiumImage: string | null;
  generatedConfig: any | null;
  lockedReference: CharacterReference | MultiPoseReferenceSet | null;
}

export function GenerationDetailsPanel({
  mockSheet,
  premiumImage,
  generatedConfig,
  lockedReference
}: GenerationDetailsPanelProps) {
  return (
    <Section title="Generation Details" icon={FileJson}>
      {!mockSheet && !premiumImage ? (
        <div className="text-sm text-zinc-500 italic p-4 text-center border border-zinc-800/50 rounded-lg bg-zinc-900/20">
          Generate a character to view details.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Character Name</span>
            <span className="text-sm text-zinc-200">{generatedConfig?.characterName || 'Unnamed Character'}</span>
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Archetype</span>
            <span className="text-sm text-zinc-200">{generatedConfig?.archetype || 'Civilian'}</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Preset</span>
            <span className="text-sm text-zinc-200">{generatedConfig?.preset}</span>
          </div>
          
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Dimensions</span>
            <span className="text-sm text-zinc-200">{generatedConfig?.spriteSize} per frame</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Animations</span>
              <span className="text-sm text-zinc-200">{mockSheet ? mockSheet.length : 1} total</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Frames</span>
              <span className="text-sm text-zinc-200">{mockSheet ? mockSheet.reduce((acc, row) => acc + row.frames, 0) : 1} total</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Layer Count</span>
              <span className="text-sm text-zinc-200">{mockSheet ? mockSheet[0]?.layers.length : 1} layers</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Active Layers</span>
              <span className="text-xs text-zinc-400 line-clamp-2" title={mockSheet ? mockSheet[0]?.layers.join(', ') : 'Premium Concept'}>
                {mockSheet ? mockSheet[0]?.layers.join(', ') : 'Premium Concept'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Prompt Snippet</span>
            <div className="text-xs text-zinc-400 bg-zinc-900/50 border border-zinc-800/50 p-2 rounded-md italic line-clamp-3">
              "{generatedConfig?.characterDescription || 'No description provided.'}"
            </div>
          </div>
          
          <div className="flex flex-col gap-1 pt-2 border-t border-zinc-800/50">
            <span className="text-[10px] text-zinc-500">
              Generated: {generatedConfig ? new Date(generatedConfig.timestamp).toLocaleTimeString() : ''}
            </span>
          </div>

          {/* Character Reference Section */}
          <ReferenceStatusPanel lockedReference={lockedReference} />
        </div>
      )}
    </Section>
  );
}
