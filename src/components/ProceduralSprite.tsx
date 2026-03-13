import React, { useEffect, useRef } from 'react';
import { drawProceduralSprite } from '../renderer/ProceduralRenderer';
import { VisualSpec } from '../parser/PromptParser';

interface ProceduralSpriteProps {
  visualSpec: VisualSpec;
  direction: string;
  animName: string;
  frameIndex: number;
  layers: string[];
  size?: number;
  artStyle?: string;
  referenceProfile?: any;
  lockedReference?: any;
  refinedImage?: string;
  id?: string;
  spriteSize?: string;
}

export function ProceduralSprite({ visualSpec, direction, animName, frameIndex, layers, size = 40, artStyle = 'Pixel Art (Retro)', referenceProfile, lockedReference, refinedImage, id, spriteSize = '32x32' }: ProceduralSpriteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, height] = spriteSize.split('x').map(Number);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Disable smoothing
    ctx.imageSmoothingEnabled = false;

    let isMounted = true;

    if (refinedImage) {
      const img = new Image();
      img.onload = () => {
        if (isMounted) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      };
      img.src = refinedImage;
    } else {
      // Draw logic
      drawProceduralSprite(ctx, visualSpec, direction, animName, frameIndex, layers, artStyle, referenceProfile, lockedReference);
    }

    return () => {
      isMounted = false;
    };
  }, [visualSpec, direction, animName, frameIndex, layers, artStyle, referenceProfile, lockedReference, refinedImage, width, height]);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      width={width}
      height={height}
      className="pixelated"
      style={{ width: size, height: size, imageRendering: 'pixelated' }}
    />
  );
}
