import { X } from 'lucide-react';
import { FlaticonIcon } from './FlaticonIcon';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export interface HistoryEntry {
  id: string;
  timestamp: number;
  mode: 'prints-per-media' | 'media-needed';
  mediaName: string;
  mediaWidth: number;
  mediaHeight: number;
  printWidth: number;
  printHeight: number;
  spacing: number;
  orientation: 'horizontal' | 'vertical';
  printShape: 'square' | 'round';
  desiredQuantity: number;
  mediaCost: number;
  extraCost: number;
  totalPrints: number;
  mediaNeeded: number;
  utilizationPercent: number;
  totalCost: number;
}

interface HistoryDrawerProps {
  history: HistoryEntry[];
  onRestore: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const formatBRL = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const HistoryDrawer = ({
  history,
  onRestore,
  onDelete,
  onClearAll,
}: HistoryDrawerProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Histórico"
          title="Histórico de cálculos"
          className="relative h-10 px-3 rounded-lg border border-border bg-card hover:bg-secondary transition-colors flex items-center justify-center gap-2 text-sm font-medium"
        >
          <FlaticonIcon name="history" />
          <span>Histórico</span>
          {history.length > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-bold flex items-center justify-center">
              {history.length}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <FlaticonIcon name="history" />
            Histórico de Cálculos
          </SheetTitle>
        </SheetHeader>

        {history.length === 0 ? (
          <div className="mt-12 text-center text-sm text-muted-foreground">
            Nenhum cálculo salvo ainda.
            <br />
            Clique em <strong>Calcular</strong> para salvar automaticamente.
          </div>
        ) : (
          <>
            <div className="mt-4 flex justify-end">
              <button
                onClick={onClearAll}
                className="text-xs flex items-center gap-1 text-destructive hover:underline"
              >
                <FlaticonIcon name="trash" className="w-3 h-3" /> Limpar tudo
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {history.map((e) => {
                const isMedia = e.mode === 'media-needed';
                const accent = isMedia ? 'text-warning' : 'text-primary';
                return (
                  <div
                    key={e.id}
                    className="bg-surface-sunken border border-border rounded-lg p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={accent}><FlaticonIcon name={isMedia ? 'layers' : 'printer'} className="w-4 h-4" /></span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {isMedia ? 'Mídias necessárias' : 'Impressos por mídia'}
                          </div>
                          <div className="text-[10px] text-muted-foreground font-mono">
                            {new Date(e.timestamp).toLocaleString('pt-BR')}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => onDelete(e.id)}
                        aria-label="Excluir"
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs font-mono text-muted-foreground space-y-0.5">
                      <div>
                        Mídia: <span className="text-foreground">{e.mediaName}</span> ({e.mediaWidth}×{e.mediaHeight}mm)
                      </div>
                      <div>
                        Impresso: <span className="text-foreground">{e.printWidth}×{e.printHeight}mm</span> · {e.printShape === 'round' ? 'Redondo' : 'Quadrado'}
                      </div>
                      {isMedia ? (
                        <div>
                          Pedido: <span className="text-foreground">{e.desiredQuantity}</span> →{' '}
                          <span className={accent}>{e.mediaNeeded} mídia(s)</span>
                        </div>
                      ) : (
                        <div>
                          Total: <span className={accent}>{e.totalPrints} impressos</span> · {e.utilizationPercent.toFixed(1)}% aprov.
                        </div>
                      )}
                      {e.totalCost > 0 && (
                        <div>
                          Custo: <span className="text-foreground">{formatBRL(e.totalCost)}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => onRestore(e)}
                      className="w-full mt-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md border border-border bg-card hover:bg-secondary transition-colors text-xs"
                    >
                      <FlaticonIcon name="restore" className="w-3 h-3" /> Restaurar este cálculo
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

