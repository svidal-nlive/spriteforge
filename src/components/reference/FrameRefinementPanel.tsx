import React from 'react';
import { Section } from '../Section';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { RefinedFrame } from '../../parser/PromptParser';

interface FrameRefinementPanelProps {
  selectedFrameId: string | null;
  setSelectedFrameId: (id: string | null) => void;
  refinedFrames: Record<string, RefinedFrame>;
  isRefining: boolean;
  handleRefineFrame: (anim: string, dir: string, idx: number) => void;
  handleRevertFrame: (id: string) => void;
}

export function FrameRefinementPanel({
  selectedFrameId,
  setSelectedFrameId,
  refinedFrames,
  isRefining,
  handleRefineFrame,
  handleRevertFrame
}: FrameRefinementPanelProps) {
  if (!selectedFrameId) return null;

  return (
    <Section title="Frame Refinement" icon={Sparkles}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-center overflow-hidden">
            {refinedFrames[selectedFrameId] ? (
              <img src={refinedFrames[selectedFrameId].refinedImage} alt="Refined" className="w-full h-full object-contain pixelated" />
            ) : (
              <div className="text-[10px] text-zinc-600">Procedural</div>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-300">{selectedFrameId.split('-').join(' ')}</span>
            <span className="text-[10px] text-zinc-500 uppercase">
              {refinedFrames[selectedFrameId] ? 'Premium Refined' : 'Procedural Base'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {!refinedFrames[selectedFrameId] ? (
            <button
              onClick={() => {
                const [anim, dir, idx] = selectedFrameId.split('-');
                handleRefineFrame(anim, dir, parseInt(idx));
              }}
              disabled={isRefining}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-500 rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              {isRefining ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Refining...
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3" />
                  Refine with Premium Model
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => handleRevertFrame(selectedFrameId)}
              className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Revert to Procedural
            </button>
          )}
          
          <button
            onClick={() => setSelectedFrameId(null)}
            className="w-full py-2 border border-zinc-800 hover:bg-zinc-800 rounded-md text-xs font-medium text-zinc-400 transition-colors"
          >
            Deselect Frame
          </button>
        </div>

        {refinedFrames[selectedFrameId] && (
          <div className="p-2 bg-amber-500/5 border border-amber-500/10 rounded-md">
            <p className="text-[10px] text-amber-200/70 leading-relaxed">
              This frame has been enhanced using Gemini 2.5 Flash. The procedural structure is preserved while visual fidelity is increased.
            </p>
          </div>
        )}
      </div>
    </Section>
  );
}
