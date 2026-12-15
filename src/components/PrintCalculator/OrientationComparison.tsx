import { CalculationResult } from './types';
import { RotateCcw, RotateCw, Trophy } from 'lucide-react';

interface OrientationComparisonProps {
  normalResult: CalculationResult;
  rotatedResult: CalculationResult;
  printWidth: number;
  printHeight: number;
}

export const OrientationComparison = ({
  normalResult,
  rotatedResult,
  printWidth,
  printHeight,
}: OrientationComparisonProps) => {
  if (printWidth <= 0 || printHeight <= 0 || printWidth === printHeight) {
    return null;
  }

  const normalIsBetter = normalResult.total >= rotatedResult.total;
  const rotatedIsBetter = rotatedResult.total > normalResult.total;

  return (
    <div className="space-y-3">
      <label className="dimension-label flex items-center gap-2">
        <RotateCcw className="w-4 h-4" />
        Comparação de Orientações
      </label>
      
      <div className="grid grid-cols-2 gap-3">
        {/* Normal orientation */}
        <div className={`relative p-4 rounded-lg border-2 transition-all ${
          normalIsBetter 
            ? 'border-success bg-success/10' 
            : 'border-border bg-surface-sunken'
        }`}>
          {normalIsBetter && (
            <Trophy className="absolute top-2 right-2 w-4 h-4 text-success" />
          )}
          <div className="text-center">
            <span className="text-xs text-muted-foreground block mb-1">
              {printWidth} × {printHeight} mm
            </span>
            <span className="font-mono text-xl font-bold text-foreground">
              {normalResult.total}
            </span>
            <span className="text-xs text-muted-foreground block mt-1">
              impressos
            </span>
            <span className="text-xs text-technical block mt-1">
              {normalResult.utilizationPercent.toFixed(1)}% uso
            </span>
          </div>
        </div>

        {/* Rotated orientation */}
        <div className={`relative p-4 rounded-lg border-2 transition-all ${
          rotatedIsBetter 
            ? 'border-success bg-success/10' 
            : 'border-border bg-surface-sunken'
        }`}>
          {rotatedIsBetter && (
            <Trophy className="absolute top-2 right-2 w-4 h-4 text-success" />
          )}
          <div className="text-center flex flex-col items-center">
            <RotateCw className="w-4 h-4 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground block mb-1">
              {printHeight} × {printWidth} mm
            </span>
            <span className="font-mono text-xl font-bold text-foreground">
              {rotatedResult.total}
            </span>
            <span className="text-xs text-muted-foreground block mt-1">
              impressos
            </span>
            <span className="text-xs text-technical block mt-1">
              {rotatedResult.utilizationPercent.toFixed(1)}% uso
            </span>
          </div>
        </div>
      </div>

      {normalResult.total !== rotatedResult.total && (
        <p className="text-xs text-center text-muted-foreground">
          {rotatedIsBetter 
            ? `Girando o impresso você ganha ${rotatedResult.total - normalResult.total} unidade(s)`
            : `A orientação atual é a melhor opção`
          }
        </p>
      )}
    </div>
  );
};

