import { VisualSpec } from '../parser/PromptParser';
import { StyleProfile, STYLE_PROFILES } from './StyleProfile';

export const PALETTES: Record<string, any> = {
  'Knight': { outline: '#111', main: '#88929e', highlight: '#b5c0c8', shadow: '#4a5462', accent: '#c23a3a', skin: '#f1c27d', weapon: '#e2e8f0' },
  'Ranger': { outline: '#1a1c11', main: '#4a5e35', highlight: '#6b824a', shadow: '#2d3b20', accent: '#8b5a2b', skin: '#e0b888', weapon: '#8b5a2b' },
  'Mage': { outline: '#1a1124', main: '#5c3a82', highlight: '#825baf', shadow: '#382054', accent: '#d4af37', skin: '#f1c27d', weapon: '#8b5a2b' },
  'Rogue': { outline: '#0a0f14', main: '#2a363b', highlight: '#425056', shadow: '#151b1e', accent: '#5c2c2c', skin: '#d2a679', weapon: '#a0aec0' },
  'Monk': { outline: '#241107', main: '#d97b29', highlight: '#f29f55', shadow: '#9c4f14', accent: '#e8c872', skin: '#c28553', weapon: '#c28553' },
  'Soldier': { outline: '#111', main: '#4b5320', highlight: '#6b733d', shadow: '#2c3211', accent: '#222', skin: '#e0b888', weapon: '#1a202c' },
  'Robot': { outline: '#0a1118', main: '#637a8c', highlight: '#8da5b8', shadow: '#3b4d5e', accent: '#e88227', skin: '#637a8c', weapon: '#e88227' },
  'Monster': { outline: '#112211', main: '#3b5e2b', highlight: '#5c8a47', shadow: '#203615', accent: '#a33030', skin: '#3b5e2b', weapon: '#e2e8f0' },
  'Civilian': { outline: '#111', main: '#5c7a99', highlight: '#82a3c7', shadow: '#3b526b', accent: '#e0e0e0', skin: '#f1c27d', weapon: '#a0aec0' },
};

export function getPoseOffsets(animName: string, frameIndex: number, direction: string) {
  let bobY = 0;
  let legL = 0;
  let legR = 0;
  let armL = 0;
  let armR = 0;
  let weaponX = 0;
  let weaponY = 0;
  let weaponRot = 0;

  const isMoving = animName === 'Walk' || animName === 'Run' || animName === 'Move';
  if (isMoving) {
    const cycle = frameIndex % 4;
    bobY = (cycle === 1 || cycle === 3) ? -1 : 0;
    legL = cycle === 1 ? -2 : cycle === 3 ? 2 : 0;
    legR = cycle === 1 ? 2 : cycle === 3 ? -2 : 0;
    armL = cycle === 1 ? 2 : cycle === 3 ? -2 : 0;
    armR = cycle === 1 ? -2 : cycle === 3 ? 2 : 0;
    
    if (animName === 'Run') {
      legL *= 2;
      legR *= 2;
      armL *= 2;
      armR *= 2;
      bobY = (cycle === 1 || cycle === 3) ? -2 : 0;
    }
  } else if (animName === 'Idle') {
    bobY = frameIndex % 4 >= 2 ? 1 : 0;
  } else if (animName === 'Attack' || animName === 'Shoot' || animName === 'Cast' || animName === 'Combo' || animName === 'Heavy') {
    const progress = frameIndex / 6; // assuming ~6 frames
    if (progress < 0.3) {
      weaponY = -2;
      weaponRot = -1;
    } else if (progress < 0.6) {
      weaponY = 2;
      weaponX = direction.includes('East') || direction === 'Right' ? 4 : direction.includes('West') || direction === 'Left' ? -4 : 0;
      weaponRot = 1;
      armR = 4;
    } else {
      weaponY = 4;
      armR = 2;
    }
  } else if (animName === 'Jump') {
    bobY = -4;
    legL = -1;
    legR = -1;
    armL = -2;
    armR = -2;
  } else if (animName === 'Fall') {
    bobY = 0;
    legL = -2;
    legR = -2;
    armL = -3;
    armR = -3;
  } else if (animName === 'Hurt') {
    bobY = -1;
    weaponX = -1;
    armL = -1;
    armR = -1;
  } else if (animName === 'Death' || animName === 'Knockdown') {
    bobY = 8;
    weaponY = 8;
    weaponRot = 1;
  }

  return { bobY, legL, legR, armL, armR, weaponX, weaponY, weaponRot };
}

export function fillRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

export function drawShape(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, outlineColor: string, outlineThickness: 'thin' | 'medium' | 'thick' = 'medium') {
  if (outlineThickness === 'thick') {
    fillRect(ctx, x - 2, y - 2, w + 4, h + 4, outlineColor);
  } else if (outlineThickness === 'medium') {
    fillRect(ctx, x - 1, y - 1, w + 2, h + 2, outlineColor);
  } else {
    // thin: no corners
    fillRect(ctx, x, y - 1, w, h + 2, outlineColor);
    fillRect(ctx, x - 1, y, w + 2, h, outlineColor);
  }
  
  fillRect(ctx, x, y, w, h, color);
}

export function drawLayer(ctx: CanvasRenderingContext2D, layer: string, visualSpec: VisualSpec, direction: string, pose: any, pal: any, styleProfile: StyleProfile, referenceProfile?: any, lockedReference?: any) {
  const isRight = direction.includes('East') || direction === 'Right';
  const isLeft = direction.includes('West') || direction === 'Left';
  const isUp = direction.includes('North');
  const isDown = direction.includes('South') || (!isUp && !isRight && !isLeft);

  // Additive and lightweight: Select pose-specific reference data if available
  let activePoseData = null;
  if (lockedReference && 'poses' in lockedReference) {
    if (isUp) activePoseData = lockedReference.poses.back;
    else if (isLeft) activePoseData = lockedReference.poses.left;
    else if (isRight) activePoseData = lockedReference.poses.right;
    else activePoseData = lockedReference.poses.front;
  }

  const flip = isLeft ? -1 : 1;
  const cx = 16;
  const cy = 16 + pose.bobY;

  const bodyBuild = referenceProfile?.bodyBuild || visualSpec.bodyBuild;
  const armorWeight = referenceProfile?.armorWeight || visualSpec.armorWeight;
  const weaponType = referenceProfile?.weaponType || visualSpec.weaponType;
  const weaponShape = referenceProfile?.weaponShape || 'standard';
  const headShape = referenceProfile?.headShape || 'standard';
  const headwear = referenceProfile?.headwearType || visualSpec.headwear;
  const cloakCape = referenceProfile?.cloakCapeType || visualSpec.cloakCape;
  const accessory = referenceProfile?.accessoryHints || visualSpec.accessory;
  const silhouetteType = referenceProfile?.silhouetteType || visualSpec.silhouetteType;
  const clothingType = referenceProfile?.clothingStyle || visualSpec.clothingType;

  let tW = 8;
  if (bodyBuild === 'heavy' || bodyBuild === 'strong' || bodyBuild === 'bulky') { tW = 12; }
  else if (bodyBuild === 'slim') { tW = 6; }
  else if (bodyBuild === 'mechanical') { tW = 10; }
  else if (bodyBuild === 'creature') { tW = 14; }
  else if (bodyBuild === 'average') { tW = 8; }

  if (armorWeight === 'heavy') { tW += 2; }
  else if (armorWeight === 'medium') { tW += 1; }

  if (silhouetteType === 'broad') { tW += 2; }
  else if (silhouetteType === 'narrow') { tW = Math.max(4, tW - 2); }

  if (isLeft || isRight) tW = Math.max(4, tW - 2);

  switch (layer) {
    case 'Shadow':
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(16, 28, 6, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'Legs':
      if (bodyBuild === 'robed' || clothingType === 'robe') {
        // Draw a skirt/robe bottom instead of separate legs
        let robeW = tW - 2;
        if (isUp || isDown) {
          drawShape(ctx, cx - robeW/2, cy + 8 + Math.min(pose.legL, pose.legR), robeW, 6, pal.main, pal.outline, styleProfile.outlineThickness);
        } else {
          drawShape(ctx, cx - robeW/2, cy + 8 + Math.min(pose.legL, pose.legR), robeW, 6, pal.main, pal.outline, styleProfile.outlineThickness);
        }
      } else {
        let legW = 3;
        if (armorWeight === 'heavy') legW = 4;
        if (bodyBuild === 'slim') legW = 2;

        if (isUp || isDown) {
          drawShape(ctx, cx - 4, cy + 8 + pose.legL, legW, 5, pal.shadow, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx + 1, cy + 8 + pose.legR, legW, 5, pal.shadow, pal.outline, styleProfile.outlineThickness);
        } else {
          drawShape(ctx, cx - 2, cy + 8 + pose.legL, legW + 1, 5, pal.shadow, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx - 2 + (2 * flip), cy + 8 + pose.legR, legW + 1, 5, pal.main, pal.outline, styleProfile.outlineThickness);
        }
      }
      break;

    case 'Feet':
      if (bodyBuild === 'robed' || clothingType === 'robe') {
        let footW = 3;
        if (isUp || isDown) {
          drawShape(ctx, cx - 4, cy + 13 + pose.legL, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx + 1, cy + 13 + pose.legR, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
        } else {
          drawShape(ctx, cx - 2 + (flip), cy + 13 + pose.legL, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx - 2 + (3 * flip), cy + 13 + pose.legR, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
        }
      } else {
        let footW = 4;
        if (armorWeight === 'heavy') footW = 5;
        if (bodyBuild === 'slim') footW = 3;

        if (isUp || isDown) {
          drawShape(ctx, cx - 5, cy + 13 + pose.legL, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx + 1, cy + 13 + pose.legR, footW, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
        } else {
          drawShape(ctx, cx - 3 + (flip), cy + 13 + pose.legL, footW + 1, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
          drawShape(ctx, cx - 3 + (3 * flip), cy + 13 + pose.legR, footW + 1, 2, pal.accent, pal.outline, styleProfile.outlineThickness);
        }
      }
      break;

    case 'Torso':
      let tH = 10;
      let tY = cy - 2;
      
      // Base height from build
      if (bodyBuild === 'heavy' || bodyBuild === 'strong' || bodyBuild === 'bulky') { tH = 11; }
      else if (bodyBuild === 'slim') { tH = 9; }
      else if (bodyBuild === 'mechanical') { tH = 12; }
      else if (bodyBuild === 'creature') { tH = 12; tY = cy - 4; }
      else if (bodyBuild === 'average') { tH = 10; }

      // Adjust for armor
      if (armorWeight === 'heavy') { tH += 1; }

      drawShape(ctx, cx - tW/2, tY, tW, tH, pal.main, pal.outline, styleProfile.outlineThickness);
      
      if (styleProfile.shadingLevels > 1) {
        if (armorWeight === 'heavy' || bodyBuild === 'heavy') {
          fillRect(ctx, cx - tW/2 + 2, tY + 2, tW - 4, tH - 4, pal.highlight);
        } else if (bodyBuild === 'robed' || clothingType === 'robe') {
          fillRect(ctx, cx - tW/2 + 2, tY, tW - 4, tH + 4, pal.accent);
        } else if (bodyBuild === 'mechanical') {
          fillRect(ctx, cx - tW/2 + 1, tY + 3, tW - 2, 2, pal.accent);
        }
      }
      
      if (styleProfile.shadingLevels > 2) {
        // Add extra shading detail
        fillRect(ctx, cx - tW/2 + 1, tY + tH - 2, tW - 2, 2, pal.shadow);
      }
      break;

    case 'Arms':
      let aW = 3;
      let aH = 7;
      if (bodyBuild === 'heavy' || bodyBuild === 'strong' || bodyBuild === 'bulky' || bodyBuild === 'mechanical') aW = 4;
      if (bodyBuild === 'slim') aW = 2;
      
      if (armorWeight === 'heavy') { aW += 1; }

      if (isUp || isDown) {
        drawShape(ctx, cx - 7 - (tW/2 - 4), cy + pose.armL, aW, aH, pal.main, pal.outline, styleProfile.outlineThickness);
        drawShape(ctx, cx + 7 + (tW/2 - 4) - aW, cy + pose.armR, aW, aH, pal.main, pal.outline, styleProfile.outlineThickness);
      } else {
        drawShape(ctx, cx - 2, cy + pose.armR, aW, aH, pal.main, pal.outline, styleProfile.outlineThickness);
      }
      break;

    case 'Head':
      let hW = 8;
      let hH = 8;
      let hY = cy - 10;
      
      if (bodyBuild === 'heavy' || bodyBuild === 'bulky' || bodyBuild === 'strong') { hW = 10; hH = 9; hY = cy - 11; }
      else if (bodyBuild === 'creature') { hW = 12; hH = 10; hY = cy - 12; }
      else if (bodyBuild === 'mechanical') { hW = 9; hH = 7; hY = cy - 9; }
      else if (bodyBuild === 'slim') { hW = 7; hH = 7; hY = cy - 9; }

      if (headShape === 'round') {
        hW += 1;
        hH -= 1;
        hY += 1;
      } else if (headShape === 'angular' || headShape === 'square') {
        hH += 1;
        hY -= 1;
      }

      drawShape(ctx, cx - hW/2, hY, hW, hH, pal.skin, pal.outline, styleProfile.outlineThickness);
      
      if (!isUp) {
        ctx.fillStyle = pal.outline;
        if (isLeft || isRight) {
          fillRect(ctx, cx + (2 * flip), hY + 3, 2, 2, pal.outline);
        } else {
          fillRect(ctx, cx - 3, hY + 3, 2, 2, pal.outline);
          fillRect(ctx, cx + 1, hY + 3, 2, 2, pal.outline);
        }
      }
      break;

    case 'HeadAccessory':
      if (headwear === 'hood') {
        drawShape(ctx, cx - 5, cy - 11, 10, 4, pal.accent, pal.outline, styleProfile.outlineThickness);
      } else if (headwear === 'hat') {
        drawShape(ctx, cx - 6, cy - 12, 12, 3, pal.main, pal.outline, styleProfile.outlineThickness);
        drawShape(ctx, cx - 3, cy - 18, 6, 6, pal.main, pal.outline, styleProfile.outlineThickness);
      } else if (headwear === 'helmet') {
        fillRect(ctx, cx - 1, cy - 15, 2, 5, pal.accent);
        if (styleProfile.accessoryComplexity === 'high') {
          fillRect(ctx, cx - 2, cy - 16, 4, 2, pal.highlight);
        }
      } else if (headwear === 'horns') {
        fillRect(ctx, cx - 5, cy - 14, 2, 4, pal.accent);
        fillRect(ctx, cx + 3, cy - 14, 2, 4, pal.accent);
      }
      break;

    case 'CloakCape':
      if (cloakCape === 'cape' || cloakCape === 'cloak' || cloakCape === 'longCape' || cloakCape === 'shortCape') {
        let capeL = cloakCape === 'shortCape' ? 8 : 14;
        if (isUp) {
          drawShape(ctx, cx - 6, cy - 2, 12, capeL, pal.accent, pal.outline, styleProfile.outlineThickness);
        } else if (isLeft || isRight) {
          drawShape(ctx, cx - 4 * flip, cy - 2, 4, capeL - 2, pal.accent, pal.outline, styleProfile.outlineThickness);
        } else {
          fillRect(ctx, cx - 7, cy, 2, capeL - 4, pal.accent);
          fillRect(ctx, cx + 5, cy, 2, capeL - 4, pal.accent);
        }
      }
      break;

    case 'BackEquipment':
      if (accessory === 'quiver') {
        if (isUp || isLeft || isRight) {
          drawShape(ctx, cx - 3, cy - 2, 6, 10, '#8b5a2b', pal.outline, styleProfile.outlineThickness);
          fillRect(ctx, cx - 2, cy - 4, 1, 3, '#fff');
        }
      } else if (accessory === 'modules') {
        if (isUp || isLeft || isRight) {
          drawShape(ctx, cx - 4, cy - 1, 8, 8, pal.highlight, pal.outline, styleProfile.outlineThickness);
        }
      }
      break;

    case 'PrimaryWeapon':
      let wX = cx + (isLeft ? -10 : 6) + pose.weaponX;
      let wY = cy + pose.weaponY;
      
      if (isUp) {
        wX = cx + 6 + pose.weaponX;
      }

      if (weaponType === 'sword' || weaponType === 'dagger') {
        let bladeL = weaponType === 'sword' ? 12 : 6;
        if (weaponShape === 'curved' || weaponShape === 'curved sword') {
          drawShape(ctx, wX, wY - bladeL/2, 3, bladeL, pal.weapon, pal.outline, styleProfile.outlineThickness);
          fillRect(ctx, wX + (isLeft ? -1 : 1), wY - bladeL/2 + 2, 1, bladeL - 4, pal.highlight);
        } else {
          drawShape(ctx, wX, wY - bladeL/2, 2, bladeL, pal.weapon, pal.outline, styleProfile.outlineThickness);
        }
        fillRect(ctx, wX - 1, wY + bladeL/2 - 2, 4, 2, pal.accent);
        if (styleProfile.weaponDetailLevel === 'high') {
          fillRect(ctx, wX, wY - bladeL/2 + 2, 1, bladeL - 4, pal.highlight);
        }
      } else if (weaponType === 'staff') {
        drawShape(ctx, wX, wY - 8, 2, 16, pal.weapon, pal.outline, styleProfile.outlineThickness);
        if (weaponShape === 'crystal' || weaponShape === 'gem') {
          drawShape(ctx, wX - 2, wY - 12, 6, 6, pal.accent, pal.outline, styleProfile.outlineThickness);
        } else {
          fillRect(ctx, wX - 1, wY - 10, 4, 4, pal.accent);
        }
        if (styleProfile.weaponDetailLevel === 'high') {
          fillRect(ctx, wX, wY - 12, 2, 2, pal.highlight);
        }
      } else if (weaponType === 'bow') {
        if (weaponShape === 'curved' || weaponShape === 'curved bow') {
          drawShape(ctx, wX + (isLeft ? 1 : -1), wY - 6, 3, 12, pal.weapon, pal.outline, styleProfile.outlineThickness);
        } else {
          drawShape(ctx, wX, wY - 6, 2, 12, pal.weapon, pal.outline, styleProfile.outlineThickness);
        }
        fillRect(ctx, wX + (isLeft ? 2 : -2), wY - 5, 1, 10, '#eee');
      } else if (weaponType === 'rifle') {
        drawShape(ctx, wX - 4, wY, 10, 3, pal.weapon, pal.outline, styleProfile.outlineThickness);
        if (styleProfile.weaponDetailLevel === 'high') {
          fillRect(ctx, wX - 2, wY - 1, 2, 2, pal.highlight);
        }
      } else if (weaponType === 'claws') {
        fillRect(ctx, wX, wY, 2, 4, pal.weapon);
        fillRect(ctx, wX + 3, wY, 2, 4, pal.weapon);
      }
      break;

    case 'SecondaryEquipment':
      if (accessory === 'shield') {
        let sX = cx + (isLeft ? 4 : -10);
        let sY = cy;
        if (isUp) sX = cx - 10;
        if (!isUp) {
          drawShape(ctx, sX, sY, 4, 8, pal.highlight, pal.outline, styleProfile.outlineThickness);
          fillRect(ctx, sX + 1, sY + 1, 2, 6, pal.accent);
          if (styleProfile.accessoryComplexity === 'high') {
            fillRect(ctx, sX + 2, sY + 2, 2, 4, pal.main);
          }
        }
      }
      break;
  }
}

function adjustColor(hex: string, saturation: 'low' | 'medium' | 'high'): string {
  // Very simple hex color adjustment
  if (!hex || hex.length !== 7) return hex;
  
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);

  if (saturation === 'high') {
    // Increase contrast/brightness
    r = Math.min(255, Math.floor(r * 1.2));
    g = Math.min(255, Math.floor(g * 1.2));
    b = Math.min(255, Math.floor(b * 1.2));
  } else if (saturation === 'low') {
    // Desaturate towards gray
    const avg = (r + g + b) / 3;
    r = Math.floor(r * 0.5 + avg * 0.5);
    g = Math.floor(g * 0.5 + avg * 0.5);
    b = Math.floor(b * 0.5 + avg * 0.5);
  }

  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function drawProceduralSprite(ctx: CanvasRenderingContext2D, visualSpec: VisualSpec, direction: string, animName: string, frameIndex: number, layers: string[], styleProfileName: string = 'Pixel Art (Retro)', referenceProfile?: any, lockedReference?: any) {
  const basePalette = PALETTES[visualSpec.archetype] || PALETTES['Civilian'];
  const styleProfile = STYLE_PROFILES[styleProfileName] || STYLE_PROFILES['Pixel Art (Retro)'];

  // Adjust palette based on style profile
  let pMain = adjustColor(referenceProfile?.mainPalette || visualSpec.primaryColor || basePalette.main, styleProfile.paletteSaturation);
  let pHighlight = adjustColor(referenceProfile?.secondaryPalette || visualSpec.secondaryColor || basePalette.highlight, styleProfile.paletteSaturation);
  let pAccent = adjustColor(referenceProfile?.accentPalette || visualSpec.accentColor || basePalette.accent, styleProfile.paletteSaturation);
  let pShadow = adjustColor(basePalette.shadow, styleProfile.paletteSaturation);

  const palette = {
    ...basePalette,
    primaryColor: pMain,
    secondaryColor: pHighlight,
    accentColor: pAccent,
    main: pMain,
    highlight: pHighlight,
    shadow: pShadow,
    accent: pAccent,
    skin: adjustColor(basePalette.skin, styleProfile.paletteSaturation),
    weapon: adjustColor(basePalette.weapon, styleProfile.paletteSaturation),
    outline: basePalette.outline
  };

  const pose = getPoseOffsets(animName, frameIndex, direction);

  const renderOrder = [
    'Shadow',
    'CloakCape',
    'BackEquipment',
    'Legs',
    'Feet',
    'Torso',
    'Arms',
    'Head',
    'HeadAccessory',
    'SecondaryEquipment',
    'PrimaryWeapon'
  ];

  let sortedLayers = [...renderOrder];
  if (direction.includes('North')) {
    sortedLayers = sortedLayers.filter(l => l !== 'CloakCape' && l !== 'BackEquipment');
    sortedLayers.push('CloakCape', 'BackEquipment');
    sortedLayers = ['PrimaryWeapon', ...sortedLayers.filter(l => l !== 'PrimaryWeapon')];
  }

  sortedLayers.forEach(layer => {
    if (layers.includes(layer)) {
      drawLayer(ctx, layer, visualSpec, direction, pose, palette, styleProfile, referenceProfile, lockedReference);
    }
  });
}
