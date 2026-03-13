/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Layers, Play, Settings, Image as ImageIcon, Download, FileJson, User, SlidersHorizontal, ChevronDown, Lock, Unlock, ZoomIn, ZoomOut, Sparkles, Pause, SkipBack, SkipForward, Film, Grid, Loader2, Plus, X, RefreshCw } from 'lucide-react';
import { ProceduralSprite } from './components/ProceduralSprite';
import { parsePrompt, VisualSpec } from './parser/PromptParser';
import { generatePremiumConcept, extractProfileFromPoses, refineSpriteFrame } from './services/aiService';
import { GEMINI_MODELS, MODEL_REGISTRY, DEFAULT_MODEL_SETTINGS, GenerationModelSettings } from './constants/models';
import { Cpu } from 'lucide-react';

import { Section } from './components/Section';
import { ModelSettingsPanel } from './components/settings/ModelSettingsPanel';
import { ReferenceOverridesPanel } from './components/reference/ReferenceOverridesPanel';
import { FrameRefinementPanel } from './components/reference/FrameRefinementPanel';
import { GenerationDetailsPanel } from './components/reference/GenerationDetailsPanel';
import { ExportPanel } from './components/settings/ExportPanel';
import { AnimationPlayerPanel } from './components/preview/AnimationPlayerPanel';
import { PreviewCanvas } from './components/preview/PreviewCanvas';
import { usePremiumConceptGeneration } from './hooks/usePremiumConceptGeneration';
import { useFrameRefinement } from './hooks/useFrameRefinement';
import { useAnimations } from './hooks/useAnimations';
import { ConstraintsSettingsPanel } from './components/settings/ConstraintsSettingsPanel';
import { AnimationsSettingsPanel } from './components/settings/AnimationsSettingsPanel';
import { FormatSettingsPanel } from './components/settings/FormatSettingsPanel';
import { CharacterSettingsPanel } from './components/settings/CharacterSettingsPanel';

import { MASTER_ANIMATIONS, PRESETS, DIRECTION_SETS, ARCHETYPES, LayerName } from './constants/gameData';

type GenerationIntent = 'EmptyInput' | 'ArchetypeOnly' | 'PromptDriven';
type GenerationMode = 'Procedural' | 'Premium';
type ReferenceSourceType = 'premiumConcept';

interface ReferenceProfile {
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

type ManualReferenceOverrides = Partial<ReferenceProfile>;

interface CharacterReference {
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

interface PoseReference {
  imageData: string;
  poseType: 'front' | 'left' | 'right' | 'back';
  promptVariant: string;
}

interface MultiPoseReferenceSet {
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

type AnyReference = CharacterReference | MultiPoseReferenceSet;

interface RefinedFrame {
  frameId: string; // e.g., "Idle-0", "Walk-2"
  originalFrame: string; // data URL of procedural frame
  refinedImage: string; // data URL of premium refined frame
  refinementSource: string;
  createdAt: number;
}

function generateReferenceProfile(spec: VisualSpec, prompt: string, archetype: string): ReferenceProfile {
  const text = (prompt + ' ' + archetype).toLowerCase();
  
  let mainPalette = '#4f46e5';
  let secondaryPalette = '#10b981';
  let accentPalette = '#f59e0b';

  if (text.includes('red')) mainPalette = '#ef4444';
  else if (text.includes('green')) mainPalette = '#22c55e';
  else if (text.includes('blue')) mainPalette = '#3b82f6';
  else if (text.includes('dark')) mainPalette = '#1f2937';

  if (text.includes('gold')) accentPalette = '#eab308';
  else if (text.includes('silver')) accentPalette = '#94a3b8';

  if (text.includes('brown') || text.includes('leather')) secondaryPalette = '#8b5cf6';

  let defaultArmorWeight = 'none';
  let defaultWeaponType = 'none';
  let defaultSilhouetteType = 'average';
  let defaultCloakCapeType = 'none';
  let defaultClothingStyle = 'casual';

  if (archetype === 'Knight') {
    defaultArmorWeight = 'heavy';
    defaultWeaponType = 'sword';
    defaultSilhouetteType = 'broad';
  } else if (archetype === 'Ranger') {
    defaultArmorWeight = 'light';
    defaultWeaponType = 'bow';
    defaultCloakCapeType = 'cloak';
  } else if (archetype === 'Mage') {
    defaultClothingStyle = 'robe';
    defaultWeaponType = 'staff';
  }

  return {
    silhouetteType: spec.bodyBuild || defaultSilhouetteType,
    bodyBuild: spec.bodyBuild || 'average',
    armorWeight: spec.armorWeight || defaultArmorWeight,
    clothingStyle: spec.clothingType || defaultClothingStyle,

    mainPalette,
    secondaryPalette,
    accentPalette,

    headShape: 'standard',
    headwearType: spec.headwear || 'none',

    torsoShape: 'standard',
    legShape: 'standard',
    footwearType: 'boots',

    weaponType: spec.weaponType || defaultWeaponType,
    weaponShape: 'standard',

    backEquipmentType: 'none',
    cloakCapeType: spec.cloakCape || defaultCloakCapeType,

    accessoryHints: spec.accessory || 'none',

    armorMaterialStyle: (spec.armorWeight || defaultArmorWeight) === 'heavy' ? 'metal' : 'leather',
    clothingMaterialStyle: 'cloth',

    shadingStyle: 'cel-shaded'
  };
}

export default function App() {
  const [preset, setPreset] = useState('Custom');
  const [archetype, setArchetype] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [characterDescription, setCharacterDescription] = useState('');
  const [artStyle, setArtStyle] = useState('Pixel Art (Retro)');
  const [spriteSize, setSpriteSize] = useState('32x32');
  const [directionMode, setDirectionMode] = useState('Top-Down (4-Dir)');
  const [modelSettings, setModelSettings] = useState<GenerationModelSettings>(DEFAULT_MODEL_SETTINGS);
  const [generationMode, setGenerationMode] = useState<GenerationMode>('Procedural');

  const [generationIntent, setGenerationIntent] = useState<GenerationIntent>('EmptyInput');
  const [hasAttemptedGeneration, setHasAttemptedGeneration] = useState(false);
  
  const [isLocking, setIsLocking] = useState(false);

  const {
    isGeneratingPremium,
    premiumImage,
    referenceCandidate,
    setPremiumImage,
    setReferenceCandidate,
    generatePremium
  } = usePremiumConceptGeneration();

  const {
    refinedFrames,
    setRefinedFrames,
    isRefining,
    handleRefineFrame,
    handleRevertFrame,
    handleRefineAnimation
  } = useFrameRefinement();

  const [lockedReference, setLockedReference] = useState<AnyReference | null>(null);
  const [referenceOverrides, setReferenceOverrides] = useState<ManualReferenceOverrides>({});
  const [premiumReferenceType, setPremiumReferenceType] = useState<'Single Concept' | 'Multi-Pose Reference Set'>('Single Concept');

  const effectiveReferenceProfile = React.useMemo(() => {
    if (!lockedReference?.referenceProfile) return undefined;
    return {
      ...lockedReference.referenceProfile,
      ...referenceOverrides
    };
  }, [lockedReference, referenceOverrides]);

  const [generatedConfig, setGeneratedConfig] = useState<{
    characterName: string;
    characterDescription: string;
    archetype: string;
    preset: string;
    artStyle: string;
    spriteSize: string;
    directionMode: string;
    timestamp: number;
  } | null>(null);

  const { animations, setAnimations, toggleAnimation, updateAnimationFrames } = useAnimations(setPreset);

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPresetName = e.target.value;
    setPreset(newPresetName);
    
    if (newPresetName === 'Custom') return;
    
    const p = PRESETS.find(x => x.name === newPresetName);
    if (!p) return;

    setDirectionMode(p.directionMode);
    
    setAnimations(prev => {
      return prev.map(anim => {
        if (p.animations[anim.name] !== undefined) {
          return { ...anim, enabled: true, frames: p.animations[anim.name] };
        } else {
          return { ...anim, enabled: false };
        }
      });
    });
  };

  const [constraints, setConstraints] = useState({
    seed: false,
    costume: false,
    silhouette: false,
  });

  const toggleConstraint = (key: keyof typeof constraints) => {
    setConstraints(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [mockSheet, setMockSheet] = useState<{ animName: string, direction: string, frames: number, layers: LayerName[] }[] | null>(null);
  const [generatedSpec, setGeneratedSpec] = useState<VisualSpec | null>(null);
  const [selectedFrameId, setSelectedFrameId] = useState<string | null>(null);

  const [selectedAnimIndex, setSelectedAnimIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(0);

  // Reset selected anim when mock sheet changes
  useEffect(() => {
    if (mockSheet && mockSheet.length > 0) {
      setSelectedAnimIndex(0);
      setCurrentFrame(0);
    } else {
      setSelectedAnimIndex(null);
    }
  }, [mockSheet]);

  // Animation loop
  useEffect(() => {
    if (!isPlaying || selectedAnimIndex === null || !mockSheet) return;

    const anim = mockSheet[selectedAnimIndex];
    if (!anim || anim.frames <= 1) return;

    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % anim.frames);
    }, 1000 / 8); // 8 FPS for mock playback

    return () => clearInterval(interval);
  }, [isPlaying, selectedAnimIndex, mockSheet]);

  const handleGenerate = async () => {
    setHasAttemptedGeneration(true);

    const isNameEmpty = characterName.trim() === '';
    const isDescEmpty = characterDescription.trim() === '';
    const isArchEmpty = archetype === '';

    let intent: GenerationIntent = 'EmptyInput';

    if (isNameEmpty && isDescEmpty && isArchEmpty) {
      intent = 'EmptyInput';
    } else if (isDescEmpty && !isArchEmpty) {
      intent = 'ArchetypeOnly';
    } else {
      intent = 'PromptDriven';
    }

    setGenerationIntent(intent);

    if (intent === 'EmptyInput') {
      setMockSheet(null);
      setPremiumImage(null);
      setGeneratedConfig(null);
      setReferenceCandidate(null);
      return;
    }

    const currentConfig = {
      characterName,
      characterDescription,
      archetype,
      preset,
      artStyle,
      spriteSize,
      directionMode,
      timestamp: Date.now()
    };

    const spec = parsePrompt(characterDescription, archetype || 'Civilian');
    setGeneratedSpec(spec);
    setGeneratedConfig(currentConfig);
    setRefinedFrames({}); // Clear refined frames for new character/generation
    setSelectedFrameId(null); // Clear selection

    if (generationMode === 'Premium') {
      await generatePremium(premiumReferenceType, spec, artStyle, modelSettings.conceptModelId);
    } else {
      setPremiumImage(null);
      setReferenceCandidate(null);
      const dirs = DIRECTION_SETS[directionMode] || DIRECTION_SETS['Top-Down (4-Dir)'];

      const selectedArchetype = ARCHETYPES[archetype as keyof typeof ARCHETYPES] || ARCHETYPES['Civilian'];
      const layers = selectedArchetype.layers;

      const sheet: { animName: string, direction: string, frames: number, layers: LayerName[] }[] = [];

      animations.filter(a => a.enabled).forEach(anim => {
        dirs.forEach(dir => {
          sheet.push({
            animName: anim.name,
            direction: dir,
            frames: anim.frames,
            layers: layers as LayerName[]
          });
        });
      });

      setMockSheet(sheet);
    }
  };

  const handleLockReference = async () => {
    if (referenceCandidate) {
      setIsLocking(true);
      setReferenceOverrides({}); // Clear overrides when locking a new reference
      setRefinedFrames({}); // Clear refined frames when reference changes
      try {
        let profile = generateReferenceProfile(
          referenceCandidate.visualSpecSnapshot,
          referenceCandidate.promptText,
          referenceCandidate.archetype
        );
        
        if ('poses' in referenceCandidate) {
          // Use Gemini Vision to extract a more confident profile from the 4 poses
          const parts: any[] = [
            { text: `Analyze these 4 character concept poses (front, left, right, back). 
Extract a JSON profile with the following keys:
- silhouetteType (e.g., broad, narrow, average)
- headwearType (e.g., none, hat, helmet, hood, horns)
- cloakCapeType (e.g., none, cape, cloak, shortCape, longCape)
- weaponType (e.g., none, sword, bow, staff, dagger, rifle, claws)
- backEquipmentType (e.g., none, quiver, backpack, wings, modules)
- torsoShape (e.g., standard, bulky, slim)
- legShape (e.g., standard, thick, thin)
Keep it lightweight and stable. Do not attempt full computer vision or segmentation.` }
          ];

          for (const pose of ['front', 'left', 'right', 'back']) {
            const poseData = referenceCandidate.poses[pose as keyof typeof referenceCandidate.poses];
            if (poseData && poseData.imageData) {
              const base64 = poseData.imageData.split(',')[1];
              const mimeType = poseData.imageData.split(';')[0].split(':')[1];
              parts.push({
                inlineData: {
                  data: base64,
                  mimeType: mimeType
                }
              });
            }
          }

          try {
            const extracted = await extractProfileFromPoses(parts);
            
            profile = {
              ...profile,
              ...extracted
            };
          } catch (e) {
            console.error("Failed to extract profile from images, falling back to text profile", e);
          }

          setLockedReference({ 
            ...referenceCandidate, 
            isLockedReferenceSet: true,
            referenceProfile: profile
          } as MultiPoseReferenceSet);
        } else {
          setLockedReference({ 
            ...referenceCandidate, 
            isLockedReference: true,
            referenceProfile: profile
          } as CharacterReference);
        }
      } finally {
        setIsLocking(false);
      }
    }
  };

  return (
    <div className="h-screen w-full bg-zinc-950 text-zinc-50 flex flex-col overflow-hidden font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="h-14 border-b border-zinc-800 flex items-center px-4 shrink-0 bg-zinc-950 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center shadow-inner shadow-white/10">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight">SpriteForge</h1>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar - Controls */}
        <aside className="w-80 border-r border-zinc-800 flex flex-col overflow-y-auto bg-zinc-900/30 shrink-0">
          <CharacterSettingsPanel
            characterName={characterName}
            setCharacterName={setCharacterName}
            archetype={archetype}
            setArchetype={setArchetype}
            characterDescription={characterDescription}
            setCharacterDescription={setCharacterDescription}
          />
          
          <FormatSettingsPanel
            generationMode={generationMode}
            setGenerationMode={setGenerationMode}
            premiumReferenceType={premiumReferenceType}
            setPremiumReferenceType={setPremiumReferenceType}
            preset={preset}
            handlePresetChange={handlePresetChange}
            artStyle={artStyle}
            setArtStyle={setArtStyle}
            spriteSize={spriteSize}
            setSpriteSize={setSpriteSize}
            directionMode={directionMode}
            setDirectionMode={setDirectionMode}
          />

          <ModelSettingsPanel 
            modelSettings={modelSettings} 
            setModelSettings={setModelSettings} 
          />

          <AnimationsSettingsPanel 
            animations={animations} 
            toggleAnimation={toggleAnimation} 
            updateAnimationFrames={updateAnimationFrames} 
          />
          
          <ConstraintsSettingsPanel 
            constraints={constraints} 
            toggleConstraint={toggleConstraint} 
          />
        </aside>

        {/* Center - Preview */}
        <section className="flex-1 flex flex-col overflow-hidden bg-zinc-950 relative">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none" />
          
          {/* Preview Header */}
          <div className="flex items-center justify-between p-4 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur z-10">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-zinc-400" />
              <h2 className="text-sm font-medium tracking-wide uppercase text-zinc-400">Preview</h2>
              {lockedReference && generationMode === 'Procedural' && (
                <span className="ml-2 px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-medium rounded border border-indigo-500/20 uppercase tracking-wider">
                  Reference Guided: Active
                </span>
              )}
            </div>
            
            {/* Zoom Controls Placeholder */}
            <div className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-md px-2 py-1">
              <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium text-zinc-300 w-12 text-center">100%</span>
              <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Preview Canvas Area */}
          <PreviewCanvas
            isGeneratingPremium={isGeneratingPremium}
            premiumImage={premiumImage}
            referenceCandidate={referenceCandidate}
            lockedReference={lockedReference}
            handleLockReference={handleLockReference}
            isLocking={isLocking}
            hasAttemptedGeneration={hasAttemptedGeneration}
            generationIntent={generationIntent}
            handleGenerate={handleGenerate}
            generationMode={generationMode}
            mockSheet={mockSheet}
            handleRefineAnimation={handleRefineAnimation}
            modelSettings={modelSettings}
            effectiveReferenceProfile={effectiveReferenceProfile}
            artStyle={artStyle}
            characterDescription={characterDescription}
            isRefining={isRefining}
            selectedFrameId={selectedFrameId}
            setSelectedFrameId={setSelectedFrameId}
            refinedFrames={refinedFrames}
            generatedSpec={generatedSpec}
            generatedConfig={generatedConfig}
            spriteSize={spriteSize}
          />
        </section>

        {/* Right Sidebar - Details & Export */}
        <aside className="w-80 border-l border-zinc-800 flex flex-col overflow-y-auto bg-zinc-900/30 shrink-0">
          <AnimationPlayerPanel
            mockSheet={mockSheet}
            premiumImage={premiumImage}
            selectedAnimIndex={selectedAnimIndex}
            setSelectedAnimIndex={setSelectedAnimIndex}
            currentFrame={currentFrame}
            setCurrentFrame={setCurrentFrame}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            generatedSpec={generatedSpec}
            generatedConfig={generatedConfig}
            artStyle={artStyle}
            spriteSize={spriteSize}
            effectiveReferenceProfile={effectiveReferenceProfile}
            lockedReference={lockedReference}
            refinedFrames={refinedFrames}
          />
          <ExportPanel mockSheet={mockSheet} premiumImage={premiumImage} />
          <GenerationDetailsPanel
            mockSheet={mockSheet}
            premiumImage={premiumImage}
            generatedConfig={generatedConfig}
            lockedReference={lockedReference}
          />

          {lockedReference && effectiveReferenceProfile && (
            <ReferenceOverridesPanel
              referenceOverrides={referenceOverrides}
              setReferenceOverrides={setReferenceOverrides}
              lockedReference={lockedReference}
            />
          )}

          <FrameRefinementPanel
            selectedFrameId={selectedFrameId}
            setSelectedFrameId={setSelectedFrameId}
            refinedFrames={refinedFrames}
            isRefining={isRefining}
            handleRefineFrame={(anim, dir, idx) => handleRefineFrame(anim, dir, idx, modelSettings.refinementModelId, effectiveReferenceProfile, artStyle, characterDescription)}
            handleRevertFrame={handleRevertFrame}
          />
        </aside>

      </main>
    </div>
  );
}
