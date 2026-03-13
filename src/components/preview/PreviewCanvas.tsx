import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { ProceduralSprite } from '../ProceduralSprite';
import { CharacterReference, MultiPoseReferenceSet, VisualSpec, RefinedFrame } from '../../parser/PromptParser';
import { GenerationModelSettings } from '../../constants/models';

interface PreviewCanvasProps {
  isGeneratingPremium: boolean;
  premiumImage: string | null;
  referenceCandidate: CharacterReference | MultiPoseReferenceSet | null;
  lockedReference: CharacterReference | MultiPoseReferenceSet | null;
  handleLockReference: () => void;
  isLocking: boolean;
  hasAttemptedGeneration: boolean;
  generationIntent: 'EmptyInput' | 'Valid';
  handleGenerate: () => void;
  generationMode: 'Procedural' | 'Premium';
  mockSheet: any[] | null;
  handleRefineAnimation: (animName: string, direction: string, frames: number, modelId: string, referenceProfile: any, artStyle: string, characterDescription: string) => void;
  modelSettings: GenerationModelSettings;
  effectiveReferenceProfile: any | null;
  artStyle: string;
  characterDescription: string;
  isRefining: boolean;
  selectedFrameId: string | null;
  setSelectedFrameId: (id: string | null) => void;
  refinedFrames: Record<string, RefinedFrame>;
  generatedSpec: VisualSpec | null;
  generatedConfig: any | null;
  spriteSize: number;
}

export function PreviewCanvas({
  isGeneratingPremium,
  premiumImage,
  referenceCandidate,
  lockedReference,
  handleLockReference,
  isLocking,
  hasAttemptedGeneration,
  generationIntent,
  handleGenerate,
  generationMode,
  mockSheet,
  handleRefineAnimation,
  modelSettings,
  effectiveReferenceProfile,
  artStyle,
  characterDescription,
  isRefining,
  selectedFrameId,
  setSelectedFrameId,
  refinedFrames,
  generatedSpec,
  generatedConfig,
  spriteSize
}: PreviewCanvasProps) {
  return (
    <div className="flex-1 overflow-auto z-10 relative">
      {isGeneratingPremium ? (
        <div className="min-h-full flex items-center justify-center p-8">
          <div className="flex flex-col items-center justify-center max-w-md text-center p-8 rounded-2xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-sm shadow-2xl">
            <div className="w-16 h-16 mb-6 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center shadow-inner">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            </div>
            <h3 className="text-lg font-medium text-zinc-200 mb-2">Generating Premium Concept</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Using Gemini to forge a high-fidelity character concept...
            </p>
          </div>
        </div>
      ) : premiumImage ? (
        <div className="min-h-full min-w-fit flex items-center justify-center p-8">
          <div className="relative bg-zinc-900/50 border border-zinc-800/80 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm flex flex-col max-w-2xl w-full">
            <div className="p-4 border-b border-zinc-800/50 bg-zinc-950/80 flex justify-between items-center">
              <span className="text-sm font-medium text-zinc-300">Premium Character Concept</span>
              {referenceCandidate && lockedReference?.id !== referenceCandidate.id && (
                <button 
                  onClick={handleLockReference}
                  disabled={isLocking}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded transition-colors shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2"
                >
                  {isLocking ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <span>Extracting...</span>
                    </>
                  ) : (
                    <span>Use as Character Reference</span>
                  )}
                </button>
              )}
              {lockedReference?.id === referenceCandidate?.id && (
                <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded border border-emerald-500/20">
                  Locked as Reference
                </span>
              )}
            </div>
            <div className="p-8 md:p-12 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg4djhIMHptOCA4aDh2OEg4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')] flex justify-center">
              {referenceCandidate && 'poses' in referenceCandidate ? (
                <div className="grid grid-cols-2 gap-4 w-full">
                  {['front', 'left', 'right', 'back'].map(pose => {
                    const poseData = (referenceCandidate as MultiPoseReferenceSet).poses[pose as keyof MultiPoseReferenceSet['poses']];
                    if (!poseData) return null;
                    return (
                      <div key={pose} className="flex flex-col items-center gap-2">
                        <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">{pose}</span>
                        <img src={poseData.imageData} alt={`${pose} pose`} className="max-w-full h-auto rounded-lg shadow-xl" />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <img src={premiumImage} alt="Premium Character Concept" className="max-w-full h-auto rounded-lg shadow-xl" />
              )}
            </div>
          </div>
        </div>
      ) : !mockSheet ? (
        <div className="min-h-full flex items-center justify-center p-8">
          <div className="flex flex-col items-center justify-center max-w-md text-center p-8 rounded-2xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-sm shadow-2xl">
            <div className="w-16 h-16 mb-6 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center shadow-inner">
              <Sparkles className="w-8 h-8 text-zinc-400" />
            </div>
            <h3 className="text-lg font-medium text-zinc-200 mb-2">
              {hasAttemptedGeneration && generationIntent === 'EmptyInput' ? 'Input Required' : 'Ready to Forge'}
            </h3>
            <p className={`text-sm leading-relaxed mb-6 ${hasAttemptedGeneration && generationIntent === 'EmptyInput' ? 'text-red-400' : 'text-zinc-400'}`}>
              {hasAttemptedGeneration && generationIntent === 'EmptyInput' 
                ? 'Enter a character description or choose an archetype to generate.' 
                : 'Configure your character details, format, and animations in the left panel. When you\'re ready, generate your custom sprite sheet.'}
            </p>
            <button 
              onClick={handleGenerate}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-md transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {generationMode === 'Premium' ? 'Generate Concept Art' : 'Generate Sprite Sheet'}
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-full min-w-fit flex items-center justify-center p-8">
          {/* Workspace Container */}
          <div className="relative bg-zinc-900/50 border border-zinc-800/80 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm flex flex-col">
            {/* Checkerboard Area */}
            <div className="p-8 md:p-12 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg4djhIMHptOCA4aDh2OEg4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')]">
              
              {/* The Sprite Sheet Grid */}
              <div className="flex flex-col gap-3 bg-zinc-950/80 p-6 rounded-xl border border-zinc-800/50 shadow-xl backdrop-blur-md">
                {mockSheet.map((row, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    {/* Row Label */}
                    <div className="w-36 flex flex-col items-end gap-1 shrink-0 group-hover:text-zinc-300 transition-colors">
                      <div className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider text-right truncate">
                        {row.animName} {row.direction !== 'Right' ? <span className="opacity-50 ml-1">{row.direction}</span> : ''}
                      </div>
                      <button
                        onClick={() => handleRefineAnimation(row.animName, row.direction, row.frames, modelSettings.refinementModelId, effectiveReferenceProfile, artStyle, characterDescription)}
                        disabled={isRefining}
                        className="text-[9px] text-indigo-400 hover:text-indigo-300 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                      >
                        Refine Row
                      </button>
                    </div>
                    
                    {/* Frames */}
                    <div className="flex gap-1.5 p-1.5 bg-zinc-900/80 rounded-lg border border-zinc-800/50 shadow-inner">
                      {Array.from({ length: row.frames }).map((_, j) => {
                        const frameId = `${row.animName}-${row.direction}-${j}`;
                        const isSelected = selectedFrameId === frameId;
                        const refinedFrame = refinedFrames[frameId];
                        
                        return (
                          <div
                            key={j}
                            onClick={() => setSelectedFrameId(isSelected ? null : frameId)}
                            className={`w-10 h-10 rounded-md shrink-0 transition-all relative overflow-hidden flex items-center justify-center cursor-pointer
                              ${isSelected ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-zinc-950 z-10 scale-110' : 'hover:bg-indigo-500/20 hover:border-indigo-500/40'}
                              ${refinedFrame ? 'border-amber-500/50 bg-amber-500/5' : 'bg-indigo-500/10 border border-indigo-500/20'}
                            `}
                            title={`${row.animName} - ${row.direction} - Frame ${j + 1}${refinedFrame ? ' (Premium Refined)' : ''}`}
                          >
                            <ProceduralSprite 
                              id={`sprite-${frameId}`}
                              visualSpec={generatedSpec!} 
                              direction={row.direction} 
                              animName={row.animName} 
                              frameIndex={j} 
                              layers={row.layers} 
                              size={40} 
                              artStyle={generatedConfig?.artStyle || artStyle}
                              spriteSize={generatedConfig?.spriteSize || spriteSize}
                              referenceProfile={effectiveReferenceProfile}
                              lockedReference={lockedReference}
                              refinedImage={refinedFrame?.refinedImage}
                            />
                            {refinedFrame && (
                              <div className="absolute top-0.5 right-0.5">
                                <Sparkles className="w-2 h-2 text-amber-400 fill-amber-400" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}
      
      {/* Reserved container for future sprite sheet rendering */}
      {/* <div className="relative shadow-2xl">
            <canvas ... />
          </div> */}
    </div>
  );
}
