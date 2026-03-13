import React from 'react';
import { Section } from '../Section';
import { Download, Image as ImageIcon, FileJson, Film, Grid } from 'lucide-react';

interface ExportPanelProps {
  mockSheet: any[] | null;
  premiumImage: string | null;
}

export function ExportPanel({ mockSheet, premiumImage }: ExportPanelProps) {
  return (
    <Section title="Export" icon={Download}>
      <div className="flex flex-col gap-3">
        <button
          disabled={!mockSheet && !premiumImage}
          onClick={() => console.log(premiumImage ? 'Exporting Premium Concept...' : 'Exporting Full Sheet PNG...')}
          className="flex items-center gap-3 p-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 disabled:opacity-50 disabled:pointer-events-none transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded bg-indigo-500/10 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20 transition-colors">
            <ImageIcon className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-zinc-200">{premiumImage ? 'Concept Art PNG' : 'Full Sheet PNG'}</span>
            <span className="text-xs text-zinc-500">{premiumImage ? 'High-fidelity character concept' : 'Single image with all frames'}</span>
          </div>
        </button>

        <button
          disabled={!mockSheet}
          onClick={() => console.log('Exporting Metadata JSON...')}
          className="flex items-center gap-3 p-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 disabled:opacity-50 disabled:pointer-events-none transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
            <FileJson className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-zinc-200">Metadata JSON</span>
            <span className="text-xs text-zinc-500">Frame coordinates & timing</span>
          </div>
        </button>

        <button
          disabled={!mockSheet}
          onClick={() => console.log('Exporting Anim Strips...')}
          className="flex items-center gap-3 p-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 disabled:opacity-50 disabled:pointer-events-none transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
            <Film className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-zinc-200">Anim Strips</span>
            <span className="text-xs text-zinc-500">One row per animation</span>
          </div>
        </button>

        <button
          disabled={!mockSheet}
          onClick={() => console.log('Exporting Individual Frames...')}
          className="flex items-center gap-3 p-3 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 disabled:opacity-50 disabled:pointer-events-none transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded bg-rose-500/10 flex items-center justify-center shrink-0 group-hover:bg-rose-500/20 transition-colors">
            <Grid className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-zinc-200">Individual Frames</span>
            <span className="text-xs text-zinc-500">ZIP of separate PNGs</span>
          </div>
        </button>
      </div>
    </Section>
  );
}
