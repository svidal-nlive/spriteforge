import React from 'react';
import { Section } from '../Section';
import { Play, Pause, SkipBack, SkipForward, ChevronDown } from 'lucide-react';
import { ProceduralSprite } from '../ProceduralSprite';
import { VisualSpec, CharacterReference, MultiPoseReferenceSet, RefinedFrame } from '../../parser/PromptParser';

interface AnimationPlayerPanelProps {
  mockSheet: any[] | null;
  premiumImage: string | null;
  selectedAnimIndex: number | null;
  setSelectedAnimIndex: (index: number | null) => void;
  currentFrame: number;
  setCurrentFrame: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  generatedSpec: VisualSpec | null;
  generatedConfig: any | null;
  artStyle: string;
  spriteSize: number;
  effectiveReferenceProfile: any | null;
  lockedReference: CharacterReference | MultiPoseReferenceSet | null;
  refinedFrames: Record<string, RefinedFrame>;
}

export function AnimationPlayerPanel({
  mockSheet,
  premiumImage,
  selectedAnimIndex,
  setSelectedAnimIndex,
  currentFrame,
  setCurrentFrame,
  isPlaying,
  setIsPlaying,
  generatedSpec,
  generatedConfig,
  artStyle,
  spriteSize,
  effectiveReferenceProfile,
  lockedReference,
  refinedFrames
}: AnimationPlayerPanelProps) {
  return (
    <Section title="Animation Player" icon={Play}>
      {!mockSheet ? (
        <div className="text-sm text-zinc-500 italic p-4 text-center border border-zinc-800/50 rounded-lg bg-zinc-900/20">
          {premiumImage ? 'Animation player is not available in Premium Concept mode.' : 'Generate a sprite sheet to preview animations.'}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-zinc-400">Select Animation</label>
            <div className="relative">
              <select
                value={selectedAnimIndex ?? ''}
                onChange={(e) => {
                  setSelectedAnimIndex(Number(e.target.value));
                  setCurrentFrame(0);
                }}
                className="w-full appearance-none bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {mockSheet.map((anim, idx) => (
                  <option key={idx} value={idx}>
                    {anim.animName} {anim.direction !== 'Right' ? `(${anim.direction})` : ''}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
          </div>

          {/* Playback Box */}
          <div className="aspect-square w-full bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-center relative overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg4djhIMHptOCA4aDh2OEg4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')]">
            {selectedAnimIndex !== null && mockSheet[selectedAnimIndex] && (
              <div className="w-32 h-32 bg-indigo-500/20 border-2 border-indigo-500/50 rounded-md flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.2)] relative overflow-hidden">
                <ProceduralSprite 
                  visualSpec={generatedSpec!} 
                  direction={mockSheet[selectedAnimIndex].direction} 
                  animName={mockSheet[selectedAnimIndex].animName} 
                  frameIndex={currentFrame} 
                  layers={mockSheet[selectedAnimIndex].layers} 
                  size={128} 
                  artStyle={generatedConfig?.artStyle || artStyle}
                  spriteSize={generatedConfig?.spriteSize || spriteSize}
                  referenceProfile={effectiveReferenceProfile}
                  lockedReference={lockedReference}
                  refinedImage={refinedFrames[`${mockSheet[selectedAnimIndex].animName}-${mockSheet[selectedAnimIndex].direction}-${currentFrame}`]?.refinedImage}
                />
                <span className="text-indigo-300 font-mono text-xl font-bold absolute z-10 drop-shadow-md bottom-2 right-2">
                  {currentFrame + 1}
                </span>
              </div>
            )}
            
            {/* Frame Counter Badge */}
            {selectedAnimIndex !== null && mockSheet[selectedAnimIndex] && (
              <div className="absolute top-2 right-2 bg-zinc-900/80 backdrop-blur border border-zinc-800 text-xs font-mono text-zinc-400 px-2 py-1 rounded">
                {currentFrame + 1} / {mockSheet[selectedAnimIndex].frames}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2">
            <button 
              onClick={() => setCurrentFrame(prev => Math.max(0, prev - 1))}
              className="p-2 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-md transition-colors"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 rounded-md transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => {
                if (selectedAnimIndex !== null) {
                  setCurrentFrame(prev => (prev + 1) % mockSheet[selectedAnimIndex].frames);
                }
              }}
              className="p-2 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-md transition-colors"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
