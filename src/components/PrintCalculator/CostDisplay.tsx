import { DollarSign } from 'lucide-react';

interface CostDisplayProps {
  mediaCost: number;
  extraCost: number;
  mediaCount: number;
  printsTotal: number;
  isMediaNeededMode: boolean;
}

const formatBRL = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const CostDisplay = ({
  mediaCost,
  extraCost,
  mediaCount,
  printsTotal,
  isMediaNeededMode,
}: CostDisplayProps) => {
  if (mediaCost <= 0 && extraCost <= 0) return null;

  const costPerMedia = mediaCost + extraCost;
  const totalCost = costPerMedia * mediaCount;
  const costPerPrint = printsTotal > 0 ? totalCost / printsTotal : 0;

  const accentColor = isMediaNeededMode ? 'text-warning' : 'text-technical';
  const labelClass = `dimension-label ${isMediaNeededMode ? 'text-smoke' : ''}`;

  return (
    <div className="space-y-3">
      <label className={labelClass}>Custos</label>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-sunken rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Custo total</span>
            <DollarSign className={`w-4 h-4 ${accentColor}`} />
          </div>
          <span className={`font-mono text-lg font-bold ${accentColor}`}>
            {formatBRL(totalCost)}
          </span>
          <div className="text-[10px] text-muted-foreground mt-1">
            {mediaCount} mídia(s) × {formatBRL(costPerMedia)}
          </div>
        </div>

        <div className="bg-surface-sunken rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Custo por impresso</span>
            <DollarSign className={`w-4 h-4 ${accentColor}`} />
          </div>
          <span className={`font-mono text-lg font-bold ${accentColor}`}>
            {printsTotal > 0 ? formatBRL(costPerPrint) : '—'}
          </span>
          <div className="text-[10px] text-muted-foreground mt-1">
            {printsTotal} impresso(s) produzido(s)
          </div>
        </div>
      </div>
    </div>
  );
};

