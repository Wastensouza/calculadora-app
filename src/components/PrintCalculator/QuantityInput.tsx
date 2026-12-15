interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
}

export const QuantityInput = ({ value, onChange }: QuantityInputProps) => {
  return (
    <div className="space-y-2">
      <label className="dimension-label text-smoke">Quantidade desejada de impressos</label>
      <div className="relative">
        <input
          type="number"
          value={value || ''}
          onChange={(e) => onChange(Math.max(0, parseInt(e.target.value) || 0))}
          placeholder="0"
          className="technical-input w-full pr-16"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
          un
        </span>
      </div>
    </div>
  );
};

