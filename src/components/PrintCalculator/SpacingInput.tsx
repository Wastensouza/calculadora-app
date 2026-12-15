import { ChangeEvent } from 'react';

interface SpacingInputProps {
  value: number;
  onChange: (value: number) => void;
  isMediaNeededMode?: boolean;
}

export const SpacingInput = ({ value, onChange, isMediaNeededMode = false }: SpacingInputProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value) || 0;
    onChange(Math.max(0, val));
  };

  return (
    <div className="space-y-3">
      <label className={`dimension-label ${isMediaNeededMode ? 'text-smoke' : ''}`}>Espaçamento (opcional)</label>
      <div className="relative">
        <input
          type="number"
          value={value || ''}
          onChange={handleChange}
          placeholder="0"
          className="technical-input w-full pr-12"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
          mm
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        Espaço entre impressos (horizontal e vertical)
      </p>
    </div>
  );
};

