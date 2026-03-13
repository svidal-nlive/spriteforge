export interface VisualSpec {
  archetype: string;
  bodyBuild: string;
  clothingType: string;
  armorWeight: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  weaponType: string;
  headwear: string;
  cloakCape: string;
  accessory: string;
  moodStyle: string;
  silhouetteType: string;
}

const DEFAULT_SPECS: Record<string, Partial<VisualSpec>> = {
  'Knight': {
    bodyBuild: 'heavy',
    clothingType: 'armored',
    armorWeight: 'heavy',
    primaryColor: '#88929e',
    secondaryColor: '#4a5462',
    accentColor: '#c23a3a',
    weaponType: 'sword',
    headwear: 'helmet',
    cloakCape: 'cape',
    accessory: 'shield',
    moodStyle: 'heroic',
    silhouetteType: 'bulky'
  },
  'Ranger': {
    bodyBuild: 'athletic',
    clothingType: 'leather',
    armorWeight: 'light',
    primaryColor: '#4a5e35',
    secondaryColor: '#2d3b20',
    accentColor: '#8b5a2b',
    weaponType: 'bow',
    headwear: 'hood',
    cloakCape: 'cloak',
    accessory: 'quiver',
    moodStyle: 'stealthy',
    silhouetteType: 'slim'
  },
  'Mage': {
    bodyBuild: 'robed',
    clothingType: 'robe',
    armorWeight: 'none',
    primaryColor: '#5c3a82',
    secondaryColor: '#382054',
    accentColor: '#d4af37',
    weaponType: 'staff',
    headwear: 'hat',
    cloakCape: 'cape',
    accessory: 'spellFocus',
    moodStyle: 'mystical',
    silhouetteType: 'vertical'
  },
  'Rogue': {
    bodyBuild: 'slim',
    clothingType: 'stealth',
    armorWeight: 'light',
    primaryColor: '#2a363b',
    secondaryColor: '#151b1e',
    accentColor: '#5c2c2c',
    weaponType: 'dagger',
    headwear: 'mask',
    cloakCape: 'none',
    accessory: 'pouch',
    moodStyle: 'stealth',
    silhouetteType: 'narrow'
  },
  'Monk': {
    bodyBuild: 'athletic',
    clothingType: 'cloth',
    armorWeight: 'none',
    primaryColor: '#d97b29',
    secondaryColor: '#9c4f14',
    accentColor: '#e8c872',
    weaponType: 'fists',
    headwear: 'none',
    cloakCape: 'none',
    accessory: 'wraps',
    moodStyle: 'disciplined',
    silhouetteType: 'balanced'
  },
  'Soldier': {
    bodyBuild: 'armored',
    clothingType: 'uniform',
    armorWeight: 'medium',
    primaryColor: '#4b5320',
    secondaryColor: '#2c3211',
    accentColor: '#222',
    weaponType: 'rifle',
    headwear: 'helmet',
    cloakCape: 'none',
    accessory: 'gear',
    moodStyle: 'tactical',
    silhouetteType: 'structured'
  },
  'Robot': {
    bodyBuild: 'mechanical',
    clothingType: 'none',
    armorWeight: 'heavy',
    primaryColor: '#637a8c',
    secondaryColor: '#3b4d5e',
    accentColor: '#e88227',
    weaponType: 'integrated',
    headwear: 'sensor',
    cloakCape: 'none',
    accessory: 'modules',
    moodStyle: 'robotic',
    silhouetteType: 'rigid'
  },
  'Monster': {
    bodyBuild: 'creature',
    clothingType: 'none',
    armorWeight: 'natural',
    primaryColor: '#3b5e2b',
    secondaryColor: '#203615',
    accentColor: '#a33030',
    weaponType: 'claws',
    headwear: 'horns',
    cloakCape: 'none',
    accessory: 'none',
    moodStyle: 'feral',
    silhouetteType: 'irregular'
  },
  'Civilian': {
    bodyBuild: 'normal',
    clothingType: 'casual',
    armorWeight: 'none',
    primaryColor: '#5c7a99',
    secondaryColor: '#3b526b',
    accentColor: '#e0e0e0',
    weaponType: 'none',
    headwear: 'none',
    cloakCape: 'none',
    accessory: 'items',
    moodStyle: 'relaxed',
    silhouetteType: 'simple'
  }
};

const COLOR_MAP: Record<string, string> = {
  'red': '#c23a3a',
  'blue': '#3a5ac2',
  'green': '#3ac25a',
  'dark': '#2a363b',
  'light': '#e0e0e0',
  'gold': '#d4af37',
  'silver': '#b5c0c8',
  'purple': '#5c3a82',
  'black': '#111111',
  'white': '#eeeeee',
  'brown': '#8b5a2b',
  'orange': '#d97b29',
  'yellow': '#e8c872',
  'pink': '#c23a8a',
  'cyan': '#3ac2c2',
};

export function parsePrompt(description: string, archetype: string): VisualSpec {
  const base = DEFAULT_SPECS[archetype] || DEFAULT_SPECS['Civilian'];
  
  const spec: VisualSpec = {
    archetype,
    bodyBuild: base.bodyBuild!,
    clothingType: base.clothingType!,
    armorWeight: base.armorWeight!,
    primaryColor: base.primaryColor!,
    secondaryColor: base.secondaryColor!,
    accentColor: base.accentColor!,
    weaponType: base.weaponType!,
    headwear: base.headwear!,
    cloakCape: base.cloakCape!,
    accessory: base.accessory!,
    moodStyle: base.moodStyle!,
    silhouetteType: base.silhouetteType!
  };

  if (!description || description.trim() === '') {
    return spec;
  }

  const lowerDesc = description.toLowerCase();

  // Parse Body Build
  if (lowerDesc.includes('heavy') || lowerDesc.includes('bulky') || lowerDesc.includes('strong')) spec.bodyBuild = 'heavy';
  if (lowerDesc.includes('slim') || lowerDesc.includes('thin') || lowerDesc.includes('skinny')) spec.bodyBuild = 'slim';
  if (lowerDesc.includes('athletic') || lowerDesc.includes('muscular')) spec.bodyBuild = 'athletic';
  if (lowerDesc.includes('average') || lowerDesc.includes('normal')) spec.bodyBuild = 'average';
  if (lowerDesc.includes('robed')) spec.bodyBuild = 'robed';
  if (lowerDesc.includes('mechanical') || lowerDesc.includes('robot')) spec.bodyBuild = 'mechanical';
  if (lowerDesc.includes('creature') || lowerDesc.includes('monster')) spec.bodyBuild = 'creature';

  // Parse Armor Weight
  if (lowerDesc.includes('heavy armor') || lowerDesc.includes('plate')) spec.armorWeight = 'heavy';
  if (lowerDesc.includes('medium armor') || lowerDesc.includes('chainmail')) spec.armorWeight = 'medium';
  if (lowerDesc.includes('light armor') || lowerDesc.includes('leather')) spec.armorWeight = 'light';
  if (lowerDesc.includes('no armor') || lowerDesc.includes('unarmored') || lowerDesc.includes('cloth')) spec.armorWeight = 'none';

  // Parse Cloak/Cape
  if (lowerDesc.includes('short cape')) spec.cloakCape = 'shortCape';
  else if (lowerDesc.includes('long cape') || lowerDesc.includes('cape')) spec.cloakCape = 'longCape';
  else if (lowerDesc.includes('cloak')) spec.cloakCape = 'cloak';
  else if (lowerDesc.includes('no cape') || lowerDesc.includes('no cloak')) spec.cloakCape = 'none';

  // Parse Silhouette
  if (lowerDesc.includes('narrow silhouette') || lowerDesc.includes('narrow')) spec.silhouetteType = 'narrow';
  if (lowerDesc.includes('broad silhouette') || lowerDesc.includes('broad')) spec.silhouetteType = 'broad';
  if (lowerDesc.includes('balanced silhouette') || lowerDesc.includes('balanced')) spec.silhouetteType = 'balanced';

  // Parse Weapon
  if (lowerDesc.includes('sword') || lowerDesc.includes('blade')) spec.weaponType = 'sword';
  if (lowerDesc.includes('bow')) spec.weaponType = 'bow';
  if (lowerDesc.includes('staff') || lowerDesc.includes('wand')) spec.weaponType = 'staff';
  if (lowerDesc.includes('dagger') || lowerDesc.includes('knife')) spec.weaponType = 'dagger';
  if (lowerDesc.includes('rifle') || lowerDesc.includes('gun')) spec.weaponType = 'rifle';
  if (lowerDesc.includes('fists') || lowerDesc.includes('unarmed')) spec.weaponType = 'fists';
  if (lowerDesc.includes('claws')) spec.weaponType = 'claws';

  // Parse Headwear
  if (lowerDesc.includes('helmet')) spec.headwear = 'helmet';
  if (lowerDesc.includes('hood')) spec.headwear = 'hood';
  if (lowerDesc.includes('hat')) spec.headwear = 'hat';
  if (lowerDesc.includes('mask')) spec.headwear = 'mask';
  if (lowerDesc.includes('horns')) spec.headwear = 'horns';
  if (lowerDesc.includes('no hat') || lowerDesc.includes('barehead')) spec.headwear = 'none';

  // Parse Colors
  const words = lowerDesc.split(/[\s,.]+/);
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (COLOR_MAP[word]) {
      // Very basic heuristic: if the word before is 'accent' or 'cape', make it accent
      if (i > 0 && (words[i-1] === 'accent' || words[i+1] === 'cape' || words[i+1] === 'eyes')) {
        spec.accentColor = COLOR_MAP[word];
      } else if (i > 0 && (words[i+1] === 'armor' || words[i+1] === 'clothes' || words[i+1] === 'robe' || words[i+1] === 'leather')) {
        spec.primaryColor = COLOR_MAP[word];
      } else {
        // Just assign to primary if not already assigned by a more specific rule, 
        // or just set primary to the first color found if we want to be simple.
        // Let's just set primaryColor to the first color we see, unless we see another.
        if (spec.primaryColor === base.primaryColor) {
          spec.primaryColor = COLOR_MAP[word];
        } else if (spec.accentColor === base.accentColor) {
          spec.accentColor = COLOR_MAP[word];
        }
      }
    }
  }

  return spec;
}
