export const MASTER_ANIMATIONS = [
  { name: 'Idle', frames: 4 },
  { name: 'Walk', frames: 6 },
  { name: 'Run', frames: 8 },
  { name: 'Move', frames: 6 },
  { name: 'Dash', frames: 4 },
  { name: 'Jump', frames: 3 },
  { name: 'Fall', frames: 2 },
  { name: 'Crouch', frames: 2 },
  { name: 'Attack', frames: 4 },
  { name: 'Combo', frames: 4 },
  { name: 'Heavy', frames: 5 },
  { name: 'JumpAttack', frames: 4 },
  { name: 'Shoot', frames: 4 },
  { name: 'Reload', frames: 4 },
  { name: 'Cast Magic', frames: 5 },
  { name: 'Cast', frames: 6 },
  { name: 'Special', frames: 6 },
  { name: 'Block', frames: 2 },
  { name: 'Hurt', frames: 2 },
  { name: 'Knockdown', frames: 4 },
  { name: 'GetUp', frames: 3 },
  { name: 'Death', frames: 6 },
  { name: 'Interact', frames: 3 },
  { name: 'Custom', frames: 4 },
];

export const PRESETS = [
  {
    name: 'Custom',
    directionMode: 'Top-Down (4-Dir)',
    animations: {} as Record<string, number>
  },
  {
    name: 'Top-Down RPG',
    directionMode: 'Top-Down (4-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Run': 6, 'Attack': 6, 'Hurt': 2, 'Death': 4 }
  },
  {
    name: 'Side-Scroller Platformer',
    directionMode: 'Side-Scroller (2-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Run': 8, 'Jump': 4, 'Fall': 2, 'Attack': 5, 'Hurt': 2, 'Death': 5 }
  },
  {
    name: 'Beat-\'Em-Up Fighter',
    directionMode: 'Side-Scroller (2-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Run': 6, 'Attack': 4, 'Combo': 4, 'Heavy': 5, 'Jump': 3, 'JumpAttack': 4, 'Hurt': 2, 'Knockdown': 4, 'GetUp': 3, 'Block': 2 }
  },
  {
    name: 'Isometric Action RPG',
    directionMode: 'Isometric (8-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Run': 6, 'Attack': 6, 'Cast': 6, 'Hurt': 2, 'Death': 4 }
  },
  {
    name: 'JRPG Overworld',
    directionMode: 'Top-Down (4-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Run': 6, 'Interact': 3 }
  },
  {
    name: 'Twin-Stick Shooter',
    directionMode: 'Top-Down (4-Dir)',
    animations: { 'Idle': 4, 'Walk': 6, 'Shoot': 4, 'Reload': 4, 'Hurt': 2, 'Death': 4 }
  },
  {
    name: 'Monster / Creature',
    directionMode: 'Side-Scroller (2-Dir)',
    animations: { 'Idle': 4, 'Move': 6, 'Attack': 6, 'Special': 6, 'Hurt': 2, 'Death': 4 }
  }
];

export type LayerName = 'Shadow' | 'CloakCape' | 'BackEquipment' | 'Legs' | 'Feet' | 'Torso' | 'Arms' | 'Head' | 'HeadAccessory' | 'SecondaryEquipment' | 'PrimaryWeapon';

export const DIRECTION_SETS: Record<string, string[]> = {
  'Side-Scroller (1-Dir)': ['Right'],
  'Side-Scroller (2-Dir)': ['Right', 'Left'],
  'Top-Down (4-Dir)': ['South', 'West', 'East', 'North'],
  'Isometric (8-Dir)': ['South', 'South-West', 'West', 'North-West', 'North', 'North-East', 'East', 'South-East']
};

export const ARCHETYPES = {
  'Knight': {
    bodyType: 'heavy',
    armorType: 'plate',
    clothingType: 'armored',
    primaryWeapon: 'sword',
    secondaryEquipment: 'shield',
    silhouetteStyle: 'bulky',
    movementStyle: 'grounded',
    layers: ['Shadow', 'CloakCape', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'SecondaryEquipment', 'PrimaryWeapon'] as LayerName[]
  },
  'Ranger': {
    bodyType: 'athletic',
    armorType: 'light',
    clothingType: 'leather',
    primaryWeapon: 'bow',
    secondaryEquipment: 'quiver',
    silhouetteStyle: 'slim',
    movementStyle: 'agile',
    layers: ['Shadow', 'CloakCape', 'BackEquipment', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon'] as LayerName[]
  },
  'Mage': {
    bodyType: 'robed',
    armorType: 'none',
    clothingType: 'robe',
    primaryWeapon: 'staff',
    secondaryEquipment: 'spellFocus',
    silhouetteStyle: 'vertical',
    movementStyle: 'floaty',
    layers: ['Shadow', 'CloakCape', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon'] as LayerName[]
  },
  'Rogue': {
    bodyType: 'slim',
    armorType: 'light',
    clothingType: 'stealth',
    primaryWeapon: 'dagger',
    secondaryEquipment: 'cloak',
    silhouetteStyle: 'narrow',
    movementStyle: 'quick',
    layers: ['Shadow', 'BackEquipment', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon'] as LayerName[]
  },
  'Monk': {
    bodyType: 'athletic',
    armorType: 'none',
    clothingType: 'cloth',
    primaryWeapon: 'fists',
    secondaryEquipment: 'wraps',
    silhouetteStyle: 'balanced',
    movementStyle: 'fluid',
    layers: ['Shadow', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon', 'SecondaryEquipment'] as LayerName[]
  },
  'Soldier': {
    bodyType: 'armored',
    armorType: 'tactical',
    clothingType: 'uniform',
    primaryWeapon: 'rifle',
    secondaryEquipment: 'gear',
    silhouetteStyle: 'structured',
    movementStyle: 'disciplined',
    layers: ['Shadow', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon', 'SecondaryEquipment'] as LayerName[]
  },
  'Robot': {
    bodyType: 'mechanical',
    armorType: 'metal',
    clothingType: 'none',
    primaryWeapon: 'integrated',
    secondaryEquipment: 'modules',
    silhouetteStyle: 'rigid',
    movementStyle: 'mechanical',
    layers: ['Shadow', 'BackEquipment', 'Feet', 'Legs', 'Torso', 'Arms', 'Head', 'PrimaryWeapon'] as LayerName[]
  },
  'Monster': {
    bodyType: 'creature',
    armorType: 'natural',
    clothingType: 'none',
    primaryWeapon: 'claws',
    secondaryEquipment: 'none',
    silhouetteStyle: 'irregular',
    movementStyle: 'feral',
    layers: ['Shadow', 'Torso', 'PrimaryWeapon'] as LayerName[]
  },
  'Civilian': {
    bodyType: 'normal',
    armorType: 'none',
    clothingType: 'casual',
    primaryWeapon: 'none',
    secondaryEquipment: 'items',
    silhouetteStyle: 'simple',
    movementStyle: 'relaxed',
    layers: ['Shadow', 'Feet', 'Legs', 'Torso', 'Arms', 'Head'] as LayerName[]
  }
};
