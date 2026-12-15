import { ChangeEvent } from 'react';

interface DimensionInputProps {
  label: string;
  width: number;
  height: number;
  onWidthChange: (value: number) => void;
  onHeightChange: (value: number) => void;
  disabled?: boolean;
  isMediaNeededMode?: boolean;
}

export const DimensionInput = ({
  label,
  width,
  height,
  onWidthChange,
  onHeightChange,
  disabled = false,
  isMediaNeededMode = false,
}: DimensionInputProps) => {
  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
    setter: (value: number) => void
  ) => {
    const value = parseInt(e.target.value) || 0;
    setter(Math.max(0, value));
  };

  return (
    <div className="space-y-3">
      <label className={`dimension-label ${isMediaNeededMode ? 'text-smoke' : ''}`}>{label}</label>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="relative">
            <input
              type="number"
              value={width || ''}
              onChange={(e) => handleChange(e, onWidthChange)}
              disabled={disabled}
              placeholder="0"
              className="technical-input w-full pr-12 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
              mm
            </span>
          </div>
          <span className="text-xs text-muted-foreground mt-1 block">Largura</span>
        </div>
        
        <span className="text-muted-foreground font-mono text-lg">×</span>
        
        <div className="flex-1">
          <div className="relative">
            <input
              type="number"
              value={height || ''}
              onChange={(e) => handleChange(e, onHeightChange)}
              disabled={disabled}
              placeholder="0"
              className="technical-input w-full pr-12 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
              mm
            </span>
          </div>
          <span className="text-xs text-muted-foreground mt-1 block">Altura</span>
        </div>
      </div>
    </div>
  );
};

