import { useState } from 'react';
import { generatePremiumConcept } from '../services/aiService';
import { CharacterReference, MultiPoseReferenceSet, VisualSpec } from '../parser/PromptParser';

export function usePremiumConceptGeneration() {
  const [isGeneratingPremium, setIsGeneratingPremium] = useState(false);
  const [premiumImage, setPremiumImage] = useState<string | null>(null);
  const [referenceCandidate, setReferenceCandidate] = useState<CharacterReference | MultiPoseReferenceSet | null>(null);

  const generatePremium = async (
    premiumReferenceType: 'Single Concept' | 'Multi-Pose Reference Set',
    spec: VisualSpec,
    artStyle: string,
    conceptModelId: string
  ) => {
    setIsGeneratingPremium(true);
    setPremiumImage(null);
    setReferenceCandidate(null);
    try {
      if (premiumReferenceType === 'Multi-Pose Reference Set') {
        const poses: ('front' | 'left' | 'right' | 'back')[] = ['front', 'left', 'right', 'back'];
        const generatedPoses: { [key: string]: { imageData: string, poseType: string, promptVariant: string } } = {};
        
        const basePrompt = `A ${artStyle.toLowerCase()} ${spec.archetype.toLowerCase()} character, ${spec.bodyBuild} build, ${spec.clothingType} clothing, ${spec.armorWeight} armor, ${spec.weaponType} weapon, ${spec.headwear}, ${spec.cloakCape}, ${spec.accessory}, ${spec.moodStyle} mood, character concept art, white background.`;
        
        await Promise.all(poses.map(async (pose) => {
          const promptVariant = `Generate the same exact character as a ${pose}-facing idle concept. ${basePrompt}`;
          try {
            const imageUrl = await generatePremiumConcept(promptVariant, conceptModelId);
            
            if (imageUrl) {
              generatedPoses[pose] = {
                imageData: imageUrl,
                poseType: pose,
                promptVariant
              };
            }
          } catch (err) {
            console.error(`Error generating ${pose} pose:`, err);
          }
        }));
        
        if (Object.keys(generatedPoses).length > 0) {
          setPremiumImage(generatedPoses['front']?.imageData || Object.values(generatedPoses)[0].imageData);
          setReferenceCandidate({
            id: crypto.randomUUID(),
            sourceType: 'premiumConcept',
            promptText: basePrompt,
            archetype: spec.archetype,
            visualSpecSnapshot: spec,
            styleProfileSnapshot: artStyle,
            poses: generatedPoses,
            createdAt: Date.now(),
            isLockedReferenceSet: false
          } as MultiPoseReferenceSet);
        }
      } else {
        const prompt = `A ${artStyle.toLowerCase()} ${spec.archetype.toLowerCase()} character, ${spec.bodyBuild} build, ${spec.clothingType} clothing, ${spec.armorWeight} armor, ${spec.weaponType} weapon, ${spec.headwear}, ${spec.cloakCape}, ${spec.accessory}, ${spec.moodStyle} mood, front facing idle pose, character concept art, white background.`;
        
        const imageUrl = await generatePremiumConcept(prompt, conceptModelId);
        
        if (imageUrl) {
          setPremiumImage(imageUrl);
          setReferenceCandidate({
            id: crypto.randomUUID(),
            imageData: imageUrl,
            sourceType: 'premiumConcept',
            promptText: prompt,
            archetype: spec.archetype,
            visualSpecSnapshot: spec,
            styleProfileSnapshot: artStyle,
            createdAt: Date.now(),
            isLockedReference: false
          } as CharacterReference);
        }
      }
    } catch (error) {
      console.error("Error generating premium image:", error);
    } finally {
      setIsGeneratingPremium(false);
    }
  };

  return {
    isGeneratingPremium,
    premiumImage,
    referenceCandidate,
    setPremiumImage,
    setReferenceCandidate,
    generatePremium
  };
}
