import { PrintShape } from './types';
import { Square, Circle } from 'lucide-react';

interface PrintShapeSelectorProps {
  shape: PrintShape;
  onChange: (shape: PrintShape) => void;
  isMediaNeededMode?: boolean;
}

export const PrintShapeSelector = ({ shape, onChange, isMediaNeededMode = false }: PrintShapeSelectorProps) => {
  const labelColor = isMediaNeededMode ? 'text-smoke' : '';
  const activeClasses = isMediaNeededMode
    ? 'border-warning bg-warning/20 text-warning'
    : 'border-primary bg-primary/10 text-primary';
  const inactiveHover = isMediaNeededMode ? 'hover:border-warning/50' : 'hover:border-primary/50';

  return (
    <div className="space-y-2">
      <label className={`dimension-label ${labelColor}`}>Formato do Impresso</label>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onChange('square')}
          className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
            shape === 'square'
              ? activeClasses
              : `border-border bg-surface-sunken text-muted-foreground ${inactiveHover}`
          }`}
        >
          <Square className="w-5 h-5" />
          <span className="text-sm font-medium">Quadrado</span>
        </button>
        <button
          onClick={() => onChange('round')}
          className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
            shape === 'round'
              ? activeClasses
              : `border-border bg-surface-sunken text-muted-foreground ${inactiveHover}`
          }`}
        >
          <Circle className="w-5 h-5" />
          <span className="text-sm font-medium">Redondo</span>
        </button>
      </div>
    </div>
  );
};

