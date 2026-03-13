import { useState } from 'react';
import { refineSpriteFrame } from '../services/aiService';

export interface RefinedFrame {
  frameId: string;
  originalFrame: string;
  refinedImage: string;
  refinementSource: string;
  createdAt: number;
}

export function useFrameRefinement() {
  const [refinedFrames, setRefinedFrames] = useState<Record<string, RefinedFrame>>({});
  const [isRefining, setIsRefining] = useState(false);

  const handleRefineFrame = async (
    animName: string, 
    direction: string, 
    frameIndex: number, 
    refinementModelId: string,
    effectiveReferenceProfile: any,
    artStyle: string,
    characterDescription: string
  ) => {
    const frameId = `${animName}-${direction}-${frameIndex}`;
    const canvas = document.getElementById(`sprite-${frameId}`) as HTMLCanvasElement;
    if (!canvas) return;

    setIsRefining(true);
    try {
      const originalFrame = canvas.toDataURL('image/png');

      const profile = effectiveReferenceProfile;
      const traits = profile ? [
        `silhouette: ${profile.silhouetteType}`,
        `build: ${profile.bodyBuild}`,
        `armor: ${profile.armorWeight}`,
        `headwear: ${profile.headwearType}`,
        `weapon: ${profile.weaponType}`,
        `colors: ${profile.mainPalette}, ${profile.secondaryPalette}, ${profile.accentPalette}`
      ].join(', ') : '';

      const prompt = `pixel-art fantasy character sprite frame, ${artStyle} style, ${direction} view, ${animName} animation pose, frame ${frameIndex + 1}, ${traits}, ${characterDescription}, consistent with existing sprite style, crisp retro pixel art, game sprite scale, transparent background`;

      const refinedImage = await refineSpriteFrame(prompt, originalFrame.split(',')[1], refinementModelId);
      
      if (refinedImage) {
        const newRefinedFrame: RefinedFrame = {
          frameId,
          originalFrame,
          refinedImage,
          refinementSource: refinementModelId,
          createdAt: Date.now()
        };

        setRefinedFrames(prev => ({
          ...prev,
          [frameId]: newRefinedFrame
        }));
      }
    } catch (e) {
      console.error("Refinement failed", e);
      alert("Premium refinement failed. Please try again.");
    } finally {
      setIsRefining(false);
    }
  };

  const handleRevertFrame = (frameId: string) => {
    setRefinedFrames(prev => {
      const next = { ...prev };
      delete next[frameId];
      return next;
    });
  };

  const handleRefineAnimation = async (
    animName: string, 
    direction: string, 
    frames: number, 
    refinementModelId: string,
    effectiveReferenceProfile: any,
    artStyle: string,
    characterDescription: string
  ) => {
    for (let i = 0; i < frames; i++) {
      await handleRefineFrame(animName, direction, i, refinementModelId, effectiveReferenceProfile, artStyle, characterDescription);
    }
  };

  return {
    refinedFrames,
    setRefinedFrames,
    isRefining,
    handleRefineFrame,
    handleRevertFrame,
    handleRefineAnimation
  };
}
