import { CalculationResult } from './types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface UtilizationDisplayProps {
  result: CalculationResult;
  isMediaNeededMode?: boolean;
}

export const UtilizationDisplay = ({ result, isMediaNeededMode = false }: UtilizationDisplayProps) => {
  const utilizationColor = result.utilizationPercent >= 70 
    ? 'text-success' 
    : result.utilizationPercent >= 50 
      ? 'text-warning' 
      : 'text-destructive';

  const wasteColor = result.wastePercent <= 30 
    ? 'text-success' 
    : result.wastePercent <= 50 
      ? 'text-warning' 
      : 'text-destructive';

  return (
    <div className="space-y-3">
      <label className={`dimension-label ${isMediaNeededMode ? 'text-smoke' : ''}`}>Eficiência</label>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Utilization */}
        <div className="bg-surface-sunken rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Aproveitamento</span>
            <TrendingUp className={`w-4 h-4 ${utilizationColor}`} />
          </div>
          <div className="flex items-end gap-1">
            <span className={`font-mono text-2xl font-bold ${utilizationColor}`}>
              {result.utilizationPercent.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground mb-1">%</span>
          </div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-success rounded-full transition-all duration-500"
              style={{ width: `${Math.min(result.utilizationPercent, 100)}%` }}
            />
          </div>
        </div>

        {/* Waste */}
        <div className="bg-surface-sunken rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Desperdício</span>
            <TrendingDown className={`w-4 h-4 ${wasteColor}`} />
          </div>
          <div className="flex items-end gap-1">
            <span className={`font-mono text-2xl font-bold ${wasteColor}`}>
              {result.wastePercent.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground mb-1">%</span>
          </div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-destructive rounded-full transition-all duration-500"
              style={{ width: `${Math.min(result.wastePercent, 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="text-xs text-center text-muted-foreground font-mono">
        Área usada: {(result.usedArea / 1000000).toFixed(4)} m² de {(result.totalArea / 1000000).toFixed(4)} m²
      </div>
    </div>
  );
};

