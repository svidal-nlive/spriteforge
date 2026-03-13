export interface StyleProfile {
  outlineThickness: 'thin' | 'medium' | 'thick';
  paletteSaturation: 'low' | 'medium' | 'high';
  shadingLevels: number;
  detailDensity: 'low' | 'medium' | 'high';
  weaponDetailLevel: 'low' | 'medium' | 'high';
  accessoryComplexity: 'low' | 'medium' | 'high';
  pixelSharpness: 'soft' | 'sharp';
}

export const STYLE_PROFILES: Record<string, StyleProfile> = {
  'Pixel Art (Retro)': {
    outlineThickness: 'medium',
    paletteSaturation: 'medium',
    shadingLevels: 2,
    detailDensity: 'medium',
    weaponDetailLevel: 'medium',
    accessoryComplexity: 'medium',
    pixelSharpness: 'sharp'
  },
  'Minimal Pixel': {
    outlineThickness: 'thin',
    paletteSaturation: 'low',
    shadingLevels: 1,
    detailDensity: 'low',
    weaponDetailLevel: 'low',
    accessoryComplexity: 'low',
    pixelSharpness: 'sharp'
  },
  'Fantasy Pixel': {
    outlineThickness: 'medium',
    paletteSaturation: 'high',
    shadingLevels: 3,
    detailDensity: 'high',
    weaponDetailLevel: 'high',
    accessoryComplexity: 'high',
    pixelSharpness: 'sharp'
  },
  'Dark Pixel': {
    outlineThickness: 'thick',
    paletteSaturation: 'low',
    shadingLevels: 3,
    detailDensity: 'medium',
    weaponDetailLevel: 'medium',
    accessoryComplexity: 'medium',
    pixelSharpness: 'sharp'
  }
};
