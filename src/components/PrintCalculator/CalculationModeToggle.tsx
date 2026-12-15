import { FlaticonIcon } from './FlaticonIcon';

export type CalculationMode = 'prints-per-media' | 'media-needed';

interface CalculationModeToggleProps {
  mode: CalculationMode;
  onChange: (mode: CalculationMode) => void;
}

export const CalculationModeToggle = ({ mode, onChange }: CalculationModeToggleProps) => {
  const isPrints = mode === 'prints-per-media';

  return (
    <div className="grid grid-cols-2 gap-2 p-1 bg-surface-sunken rounded-xl border border-border">
      <button
        onClick={() => onChange('prints-per-media')}
        className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg font-medium text-sm transition-all duration-200 ${
          isPrints
            ? 'bg-primary text-primary-foreground shadow-md'
            : 'bg-transparent text-muted-foreground hover:text-foreground'
        }`}
      >
        <FlaticonIcon name="grid" className="w-5 h-5" />
        Impressos por mídia
      </button>
      <button
        onClick={() => onChange('media-needed')}
        className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg font-medium text-sm transition-all duration-200 ${
          !isPrints
            ? 'bg-warning text-warning-foreground shadow-md'
            : 'bg-transparent text-muted-foreground hover:text-foreground'
        }`}
      >
        <FlaticonIcon name="layers" className="w-5 h-5" />
        Mídias necessárias
      </button>
    </div>
  );
};

