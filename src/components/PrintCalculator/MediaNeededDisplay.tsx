import { CalculationResult } from './types';
import { Layers } from 'lucide-react';

interface MediaNeededDisplayProps {
  result: CalculationResult;
  quantity: number;
}

export const MediaNeededDisplay = ({ result, quantity }: MediaNeededDisplayProps) => {
  const printsPerMedia = result.total;
  const mediaNeeded = printsPerMedia > 0 && quantity > 0
    ? Math.ceil(quantity / printsPerMedia)
    : 0;
  const totalProduced = mediaNeeded * printsPerMedia;
  const leftover = totalProduced - quantity;

  return (
    <div className="space-y-4">
      <label className="dimension-label text-smoke">Resultado</label>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-sunken rounded-lg p-4 text-center">
          <span className="text-xs text-muted-foreground block mb-1">Impressos por mídia</span>
          <span className="font-mono text-2xl font-bold text-foreground">{printsPerMedia}</span>
        </div>
        <div className="bg-surface-sunken rounded-lg p-4 text-center">
          <span className="text-xs text-muted-foreground block mb-1">Quantidade pedida</span>
          <span className="font-mono text-2xl font-bold text-foreground">{quantity}</span>
        </div>
      </div>

      <div className="font-mono text-4xl font-bold bg-surface-elevated border-2 border-warning/40 rounded-xl p-6 text-center shadow-lg animate-pulse-glow-warning">
        <div className="flex items-center justify-center gap-3">
          <Layers className="w-8 h-8 text-warning" />
          <div>
            <span className="block text-sm text-muted-foreground font-sans font-normal mb-1">
              Mídias necessárias
            </span>
            <span className="text-warning">{mediaNeeded}</span>
          </div>
        </div>
      </div>

      {mediaNeeded > 0 && (
        <div className="text-center text-sm text-muted-foreground font-mono space-y-1">
          <div>Total produzido: {totalProduced} impressos</div>
          {leftover > 0 && <div>Sobra: {leftover} impressos</div>}
        </div>
      )}
    </div>
  );
};

