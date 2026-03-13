import React, { useState } from 'react';
import { SlidersHorizontal, Unlock, Plus, X } from 'lucide-react';
import { Section } from '../Section';
import { ManualReferenceOverrides, CharacterReference, MultiPoseReferenceSet } from '../../parser/PromptParser';

function OverrideSelect({ label, field, options, overrides, onChange, inferred }: { label: string, field: keyof ManualReferenceOverrides, options: string[], overrides: ManualReferenceOverrides, onChange: React.Dispatch<React.SetStateAction<ManualReferenceOverrides>>, inferred?: string }) {
  const isOverridden = overrides[field] !== undefined;
  const value = isOverridden ? overrides[field] : (inferred || 'none');

  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-zinc-400 w-24 shrink-0">{label}</span>
      <div className="flex items-center gap-1 flex-1">
        <select
          value={value}
          onChange={(e) => {
            const val = e.target.value;
            onChange(prev => ({ ...prev, [field]: val }));
          }}
          className={`flex-1 bg-zinc-900 border text-xs rounded px-2 py-1 outline-none transition-colors ${isOverridden ? 'border-indigo-500/50 text-indigo-200' : 'border-zinc-700 text-zinc-300'}`}
        >
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {isOverridden && (
          <button
            onClick={() => {
              onChange(prev => {
                const next = { ...prev };
                delete next[field];
                return next;
              });
            }}
            className="p-1 text-zinc-500 hover:text-zinc-300"
            title="Reset to inferred value"
          >
            <Unlock className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}

function OverrideColor({ label, field, overrides, onChange, inferred }: { label: string, field: keyof ManualReferenceOverrides, overrides: ManualReferenceOverrides, onChange: React.Dispatch<React.SetStateAction<ManualReferenceOverrides>>, inferred?: string }) {
  const isOverridden = overrides[field] !== undefined;
  const value = isOverridden ? overrides[field] : (inferred || '#000000');

  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-zinc-400 w-24 shrink-0">{label}</span>
      <div className="flex items-center gap-1 flex-1">
        <div className={`flex-1 flex items-center gap-2 bg-zinc-900 border rounded px-2 py-1 transition-colors ${isOverridden ? 'border-indigo-500/50' : 'border-zinc-700'}`}>
          <input
            type="color"
            value={value}
            onChange={(e) => {
              const val = e.target.value;
              onChange(prev => ({ ...prev, [field]: val }));
            }}
            className="w-4 h-4 rounded cursor-pointer bg-transparent border-0 p-0"
          />
          <span className={`text-xs font-mono ${isOverridden ? 'text-indigo-200' : 'text-zinc-300'}`}>{value}</span>
        </div>
        {isOverridden && (
          <button
            onClick={() => {
              onChange(prev => {
                const next = { ...prev };
                delete next[field];
                return next;
              });
            }}
            className="p-1 text-zinc-500 hover:text-zinc-300"
            title="Reset to inferred value"
          >
            <Unlock className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}

function AccessoryHintsOverride({ label, field, overrides, onChange, inferred }: { label: string, field: keyof ManualReferenceOverrides, overrides: ManualReferenceOverrides, onChange: React.Dispatch<React.SetStateAction<ManualReferenceOverrides>>, inferred?: string[] }) {
  const isOverridden = overrides[field] !== undefined;
  const value = isOverridden ? (overrides[field] as unknown as string[]) : (inferred || []);

  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim()) {
      const current = isOverridden ? (overrides[field] as unknown as string[]) : (inferred || []);
      onChange(prev => ({ ...prev, [field]: [...current, inputValue.trim()] }));
      setInputValue('');
    }
  };

  const handleRemove = (index: number) => {
    const current = isOverridden ? (overrides[field] as unknown as string[]) : (inferred || []);
    const next = [...current];
    next.splice(index, 1);
    onChange(prev => ({ ...prev, [field]: next }));
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-zinc-400 w-24 shrink-0">{label}</span>
        <div className="flex items-center gap-1 flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd();
              }
            }}
            placeholder="Add accessory..."
            className={`flex-1 bg-zinc-900 border text-xs rounded px-2 py-1 outline-none transition-colors ${isOverridden ? 'border-indigo-500/50 text-indigo-200' : 'border-zinc-700 text-zinc-300'}`}
          />
          <button onClick={handleAdd} className="p-1 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300">
            <Plus className="w-3 h-3" />
          </button>
          {isOverridden && (
            <button
              onClick={() => {
                onChange(prev => {
                  const next = { ...prev };
                  delete next[field];
                  return next;
                });
              }}
              className="p-1 text-zinc-500 hover:text-zinc-300"
              title="Reset to inferred value"
            >
              <Unlock className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1 pl-26">
          {value.map((hint, i) => (
            <div key={i} className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] ${isOverridden ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}>
              <span>{hint}</span>
              {isOverridden && (
                <button onClick={() => handleRemove(i)} className="hover:text-indigo-100">
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ReferenceOverridesPanelProps {
  lockedReference: CharacterReference | MultiPoseReferenceSet | null;
  effectiveReferenceProfile: any;
  referenceOverrides: ManualReferenceOverrides;
  setReferenceOverrides: React.Dispatch<React.SetStateAction<ManualReferenceOverrides>>;
}

export function ReferenceOverridesPanel({ lockedReference, effectiveReferenceProfile, referenceOverrides, setReferenceOverrides }: ReferenceOverridesPanelProps) {
  if (!lockedReference || !effectiveReferenceProfile) return null;

  return (
    <Section title="Reference Overrides" icon={SlidersHorizontal}>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-zinc-400">
            {Object.keys(referenceOverrides).length} active overrides
          </span>
          {Object.keys(referenceOverrides).length > 0 && (
            <button 
              onClick={() => setReferenceOverrides({})}
              className="text-xs text-indigo-400 hover:text-indigo-300"
            >
              Reset All
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <OverrideSelect 
            label="Silhouette" 
            field="silhouetteType" 
            options={['average', 'broad', 'narrow']} 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.silhouetteType} 
          />
          <OverrideSelect 
            label="Body Build" 
            field="bodyBuild" 
            options={['average', 'heavy', 'light', 'muscular']} 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.bodyBuild} 
          />
          <OverrideSelect 
            label="Armor" 
            field="armorWeight" 
            options={['none', 'light', 'medium', 'heavy']} 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.armorWeight} 
          />
          <OverrideSelect 
            label="Headwear" 
            field="headwearType" 
            options={['none', 'helmet', 'hat', 'hood', 'crown', 'bandana']} 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.headwearType} 
          />
          <OverrideSelect 
            label="Weapon" 
            field="weaponType" 
            options={['none', 'sword', 'bow', 'staff', 'dagger', 'axe', 'spear', 'gun']} 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.weaponType} 
          />
          
          <div className="h-px bg-zinc-800/50 my-1" />
          
          <OverrideColor 
            label="Main Color" 
            field="mainPalette" 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.mainPalette} 
          />
          <OverrideColor 
            label="Secondary Color" 
            field="secondaryPalette" 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.secondaryPalette} 
          />
          <OverrideColor 
            label="Accent Color" 
            field="accentPalette" 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.accentPalette} 
          />

          <div className="h-px bg-zinc-800/50 my-1" />

          <AccessoryHintsOverride 
            label="Accessories" 
            field="accessoryHints" 
            overrides={referenceOverrides} 
            onChange={setReferenceOverrides} 
            inferred={lockedReference.referenceProfile?.accessoryHints} 
          />
        </div>
      </div>
    </Section>
  );
}
