import { useState } from 'react';
import { MASTER_ANIMATIONS } from '../../constants/constants';

export function useAnimations(setPreset: (preset: string) => void) {
  const [animations, setAnimations] = useState(
    MASTER_ANIMATIONS.map(a => ({
      ...a,
      enabled: a.name === 'Idle' || a.name === 'Walk'
    }))
  );

  const toggleAnimation = (index: number) => {
    setPreset('Custom');
    const newAnims = [...animations];
    newAnims[index].enabled = !newAnims[index].enabled;
    setAnimations(newAnims);
  };

  const updateAnimationFrames = (index: number, frames: number) => {
    setPreset('Custom');
    const newAnims = [...animations];
    newAnims[index].frames = Math.max(1, frames);
    setAnimations(newAnims);
  };

  return {
    animations,
    setAnimations,
    toggleAnimation,
    updateAnimationFrames
  };
}
