import { CalculationResult } from './types';
import { Printer } from 'lucide-react';

interface ResultDisplayProps {
  result: CalculationResult;
}

export const ResultDisplay = ({ result }: ResultDisplayProps) => {
  return (
    <div className="space-y-4">
      <label className="dimension-label">Resultado</label>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-sunken rounded-lg p-4 text-center">
          <span className="text-xs text-muted-foreground block mb-1">Horizontal</span>
          <span className="font-mono text-2xl font-bold text-foreground">{result.horizontal}</span>
        </div>
        <div className="bg-surface-sunken rounded-lg p-4 text-center">
          <span className="text-xs text-muted-foreground block mb-1">Vertical</span>
          <span className="font-mono text-2xl font-bold text-foreground">{result.vertical}</span>
        </div>
      </div>
      
      <div className="result-display animate-pulse-glow">
        <div className="flex items-center justify-center gap-3">
          <Printer className="w-8 h-8 text-technical" />
          <div>
            <span className="block text-sm text-muted-foreground font-sans font-normal mb-1">
              Quantidade Total
            </span>
            <span className="text-technical">{result.total}</span>
          </div>
        </div>
      </div>
      
      <div className="text-center text-sm text-muted-foreground font-mono">
        {result.horizontal} × {result.vertical} = {result.total} impressos
      </div>
    </div>
  );
};

