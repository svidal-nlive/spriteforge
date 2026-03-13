import { VisualSpec } from '../parser/PromptParser';

export type ReferenceSourceType = 'premiumConcept';

export interface ReferenceProfile {
  silhouetteType: string;
  bodyBuild: string;
  armorWeight: string;
  clothingStyle: string;

  mainPalette: string;
  secondaryPalette: string;
  accentPalette: string;

  headShape: string;
  headwearType: string;

  torsoShape: string;
  legShape: string;
  footwearType: string;

  weaponType: string;
  weaponShape: string;

  backEquipmentType: string;
  cloakCapeType: string;

  accessoryHints: string;

  armorMaterialStyle: string;
  clothingMaterialStyle: string;

  shadingStyle: string;
}

export type ManualReferenceOverrides = Partial<ReferenceProfile>;

export interface CharacterReference {
  id: string;
  imageData: string;
  sourceType: ReferenceSourceType;
  promptText: string;
  archetype: string;
  visualSpecSnapshot: VisualSpec;
  styleProfileSnapshot: string;
  createdAt: number;
  isLockedReference: boolean;
  referenceProfile?: ReferenceProfile;
}

export interface PoseReference {
  imageData: string;
  poseType: 'front' | 'left' | 'right' | 'back';
  promptVariant: string;
}

export interface MultiPoseReferenceSet {
  id: string;
  sourceType: ReferenceSourceType;
  archetype: string;
  promptText: string;
  visualSpecSnapshot: VisualSpec;
  styleProfileSnapshot: string;
  referenceProfile?: ReferenceProfile;
  poses: {
    front?: PoseReference;
    left?: PoseReference;
    right?: PoseReference;
    back?: PoseReference;
  };
  createdAt: number;
  isLockedReferenceSet: boolean;
}

export type AnyReference = CharacterReference | MultiPoseReferenceSet;

export interface RefinedFrame {
  frameId: string; // e.g., "Idle-0", "Walk-2"
  originalFrame: string; // data URL of procedural frame
  refinedImage: string; // data URL of premium refined frame
  refinementSource: string;
  createdAt: number;
}
