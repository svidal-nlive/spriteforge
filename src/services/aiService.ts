import { GoogleGenAI } from '@google/genai';
import { GEMINI_MODELS, MODEL_REGISTRY, ModelDefinition } from '../constants/models';

const getAI = (providerId: string = 'google') => {
  if (providerId === 'google') {
    const apiKey = process.env.SPRITEFORGE_PROVIDER_GOOGLE_KEY || process.env.GEMINI_API_KEY || '';
    return new GoogleGenAI({ apiKey });
  }
  // Future providers like OpenAI would be handled here
  throw new Error(`Provider ${providerId} not supported yet`);
};

function getModelDefinition(modelId: string): ModelDefinition {
  for (const provider of MODEL_REGISTRY) {
    const model = provider.models.find(m => m.modelId === modelId);
    if (model) return model;
  }
  // Fallback to default Gemini if not found
  return {
    modelId: GEMINI_MODELS.CONCEPT_GENERATION,
    displayName: 'Gemini 2.5 Flash Image',
    providerId: 'google',
    capabilities: ['conceptGeneration', 'referenceSetGeneration', 'frameRefinement', 'fastMode'],
    isEnabled: true
  };
}

export async function generatePremiumConcept(prompt: string, modelId: string = GEMINI_MODELS.CONCEPT_GENERATION) {
  const modelDef = getModelDefinition(modelId);
  
  if (modelDef.providerId === 'google') {
    const ai = getAI('google');
    
    // Check if it's an Imagen model or Gemini model
    if (modelId.startsWith('imagen')) {
      const response = await ai.models.generateImages({
        model: modelId,
        prompt: prompt,
        config: {
          numberOfImages: 1,
          aspectRatio: '1:1',
        },
      });
      
      const base64 = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64}`;
    } else {
      const response = await ai.models.generateContent({
        model: modelId,
        contents: prompt,
      });
      
      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }
      return imageUrl;
    }
  }
  
  throw new Error(`Generation with model ${modelId} not implemented`);
}

export async function extractProfileFromPoses(parts: any[]) {
  const ai = getAI('google');
  const response = await ai.models.generateContent({
    model: GEMINI_MODELS.PROFILE_EXTRACTION,
    contents: { parts },
    config: {
      responseMimeType: 'application/json',
    }
  });
  
  const jsonStr = response.text.trim();
  return JSON.parse(jsonStr);
}

export async function refineSpriteFrame(prompt: string, originalFrameBase64: string, modelId: string = GEMINI_MODELS.FRAME_REFINEMENT) {
  const modelDef = getModelDefinition(modelId);

  if (modelDef.providerId === 'google') {
    const ai = getAI('google');
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { text: prompt },
          { inlineData: { data: originalFrameBase64, mimeType: 'image/png' } }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    let refinedImage = '';
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        refinedImage = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
    return refinedImage;
  }

  throw new Error(`Refinement with model ${modelId} not implemented`);
}
