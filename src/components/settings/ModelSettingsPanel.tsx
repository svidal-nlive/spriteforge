import React from 'react';
import { Cpu, ChevronDown } from 'lucide-react';
import { MODEL_REGISTRY, GenerationModelSettings } from '../../constants/models';
import { Section } from '../Section';

interface ModelSettingsPanelProps {
  modelSettings: GenerationModelSettings;
  setModelSettings: React.Dispatch<React.SetStateAction<GenerationModelSettings>>;
}

export function ModelSettingsPanel({ modelSettings, setModelSettings }: ModelSettingsPanelProps) {
  return (
    <Section title="AI Models" icon={Cpu}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="conceptModel" className="text-xs font-medium text-zinc-400">Concept Generation</label>
          <div className="relative">
            <select
              id="conceptModel"
              value={modelSettings.conceptModelId}
              onChange={(e) => setModelSettings(prev => ({ ...prev, conceptModelId: e.target.value }))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              {MODEL_REGISTRY.map(provider => (
                <optgroup key={provider.providerId} label={provider.displayName}>
                  {provider.models.filter(m => m.capabilities.includes('conceptGeneration')).map(model => (
                    <option key={model.modelId} value={model.modelId} disabled={!model.isEnabled}>
                      {model.displayName} {!model.isEnabled && '(Coming Soon)'}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="referenceModel" className="text-xs font-medium text-zinc-400">Reference Generation</label>
          <div className="relative">
            <select
              id="referenceModel"
              value={modelSettings.referenceModelId}
              onChange={(e) => setModelSettings(prev => ({ ...prev, referenceModelId: e.target.value }))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              {MODEL_REGISTRY.map(provider => (
                <optgroup key={provider.providerId} label={provider.displayName}>
                  {provider.models.filter(m => m.capabilities.includes('referenceSetGeneration')).map(model => (
                    <option key={model.modelId} value={model.modelId} disabled={!model.isEnabled}>
                      {model.displayName} {!model.isEnabled && '(Coming Soon)'}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="refinementModel" className="text-xs font-medium text-zinc-400">Frame Refinement</label>
          <div className="relative">
            <select
              id="refinementModel"
              value={modelSettings.refinementModelId}
              onChange={(e) => setModelSettings(prev => ({ ...prev, refinementModelId: e.target.value }))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-3 pr-8 py-2 text-sm text-zinc-100 appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors cursor-pointer"
            >
              {MODEL_REGISTRY.map(provider => (
                <optgroup key={provider.providerId} label={provider.displayName}>
                  {provider.models.filter(m => m.capabilities.includes('frameRefinement')).map(model => (
                    <option key={model.modelId} value={model.modelId} disabled={!model.isEnabled}>
                      {model.displayName} {!model.isEnabled && '(Coming Soon)'}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>
    </Section>
  );
}
