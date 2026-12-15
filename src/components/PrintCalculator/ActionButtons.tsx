import { FlaticonIcon } from './FlaticonIcon';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ActionButtonsProps {
  onCalculate: () => void;
  onClear: () => void;
  isMediaNeededMode: boolean;
}

export const ActionButtons = ({ onCalculate, onClear, isMediaNeededMode }: ActionButtonsProps) => {
  const calcBg = isMediaNeededMode
    ? 'bg-warning hover:bg-warning/90 text-primary-foreground'
    : 'bg-primary hover:bg-primary/90 text-primary-foreground';

  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex gap-3 pt-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onCalculate}
              aria-label="Calcular"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 shadow-md ${calcBg}`}
            >
              <FlaticonIcon name="calculator" />
              <span>Calcular</span>
            </button>
          </TooltipTrigger>
          <TooltipContent>Calcular</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onClear}
              aria-label="Limpar"
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-lg font-medium transition-all duration-200 border-2 border-border bg-secondary text-secondary-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50"
            >
              <FlaticonIcon name="eraser" />
              <span>Limpar</span>
            </button>
          </TooltipTrigger>
          <TooltipContent>Limpar</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};

