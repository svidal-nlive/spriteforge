export type ModelCapability = 
  | 'conceptGeneration' 
  | 'referenceSetGeneration' 
  | 'frameRefinement' 
  | 'imageEditing' 
  | 'fastMode' 
  | 'premiumMode';

export interface ModelDefinition {
  modelId: string;
  displayName: string;
  providerId: string;
  capabilities: ModelCapability[];
  isDefault?: boolean;
  isEnabled: boolean;
}

export interface ModelProvider {
  providerId: string;
  displayName: string;
  models: ModelDefinition[];
}

export const MODEL_REGISTRY: ModelProvider[] = [
  {
    providerId: 'google',
    displayName: 'Google Gemini',
    models: [
      {
        modelId: 'gemini-2.5-flash-image',
        displayName: 'Gemini 2.5 Flash Image',
        providerId: 'google',
        capabilities: ['conceptGeneration', 'referenceSetGeneration', 'frameRefinement', 'fastMode'],
        isDefault: true,
        isEnabled: true,
      },
      {
        modelId: 'gemini-3.1-flash-preview',
        displayName: 'Gemini 3.1 Flash Preview',
        providerId: 'google',
        capabilities: ['conceptGeneration', 'fastMode'],
        isEnabled: true,
      },
      {
        modelId: 'imagen-4.0-generate-001',
        displayName: 'Imagen 4.0',
        providerId: 'google',
        capabilities: ['conceptGeneration', 'premiumMode'],
        isEnabled: true,
      }
    ]
  },
  {
    providerId: 'openai',
    displayName: 'OpenAI',
    models: [
      {
        modelId: 'dall-e-3',
        displayName: 'DALL-E 3',
        providerId: 'openai',
        capabilities: ['conceptGeneration', 'premiumMode'],
        isEnabled: false, // Placeholder for future
      }
    ]
  }
];

export const GEMINI_MODELS = {
  CONCEPT_GENERATION: 'gemini-2.5-flash-image',
  PROFILE_EXTRACTION: 'gemini-3.1-flash-preview',
  FRAME_REFINEMENT: 'gemini-2.5-flash-image',
};

export interface GenerationModelSettings {
  conceptModelId: string;
  referenceModelId: string;
  refinementModelId: string;
}

export const DEFAULT_MODEL_SETTINGS: GenerationModelSettings = {
  conceptModelId: GEMINI_MODELS.CONCEPT_GENERATION,
  referenceModelId: GEMINI_MODELS.CONCEPT_GENERATION,
  refinementModelId: GEMINI_MODELS.FRAME_REFINEMENT,
};
