import { Orientation } from './types';
import { FlaticonIcon } from './FlaticonIcon';

interface OrientationToggleProps {
  orientation: Orientation;
  onChange: (orientation: Orientation) => void;
  isMediaNeededMode?: boolean;
}

export const OrientationToggle = ({ orientation, onChange, isMediaNeededMode = false }: OrientationToggleProps) => {
  const labelColor = isMediaNeededMode ? 'text-smoke' : '';
  const activeClasses = isMediaNeededMode
    ? 'bg-warning text-primary-foreground border-warning shadow-md'
    : 'media-button-active';
  const inactiveClasses = isMediaNeededMode
    ? 'bg-secondary text-secondary-foreground border-border hover:bg-warning/10 hover:text-warning hover:border-warning/50'
    : 'media-button-inactive';

  return (
    <div className="space-y-3">
      <label className={`dimension-label ${labelColor}`}>Orientação da Mídia</label>
      <div className="flex gap-2">
        <button
          onClick={() => onChange('horizontal')}
          className={`media-button flex items-center gap-2 ${
            orientation === 'horizontal' ? activeClasses : inactiveClasses
          }`}
        >
          <FlaticonIcon name="landscape" className="w-4 h-4" />
          Horizontal
        </button>
        <button
          onClick={() => onChange('vertical')}
          className={`media-button flex items-center gap-2 ${
            orientation === 'vertical' ? activeClasses : inactiveClasses
          }`}
        >
          <FlaticonIcon name="portrait" className="w-4 h-4" />
          Vertical
        </button>
      </div>
    </div>
  );
};

