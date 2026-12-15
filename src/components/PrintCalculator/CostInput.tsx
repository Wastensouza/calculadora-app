import { useState } from 'react';
import { ChevronDown, DollarSign } from 'lucide-react';

interface CostInputProps {
  mediaCost: number;
  extraCost: number;
  onMediaCostChange: (v: number) => void;
  onExtraCostChange: (v: number) => void;
  isMediaNeededMode: boolean;
}

export const CostInput = ({
  mediaCost,
  extraCost,
  onMediaCostChange,
  onExtraCostChange,
  isMediaNeededMode,
}: CostInputProps) => {
  const [open, setOpen] = useState(mediaCost > 0 || extraCost > 0);
  const labelClass = `dimension-label ${isMediaNeededMode ? 'text-smoke' : ''}`;
  const iconColor = isMediaNeededMode ? 'text-warning' : 'text-primary';

  return (
    <div className="border-t border-border pt-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <DollarSign className={`w-4 h-4 ${iconColor}`} />
          <span className={labelClass}>Custos (opcional)</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-4 space-y-4 animate-slide-in">
          <div className="space-y-2">
            <label className={labelClass}>Custo por mídia</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
                R$
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={mediaCost || ''}
                onChange={(e) => onMediaCostChange(Math.max(0, parseFloat(e.target.value) || 0))}
                placeholder="0,00"
                className="technical-input w-full pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className={labelClass}>Insumos extras por mídia</label>
            <p className="text-xs text-muted-foreground">Tinta, laminação, acabamento etc.</p>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
                R$
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={extraCost || ''}
                onChange={(e) => onExtraCostChange(Math.max(0, parseFloat(e.target.value) || 0))}
                placeholder="0,00"
                className="technical-input w-full pl-10"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

