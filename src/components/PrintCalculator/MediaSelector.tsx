import { MediaPreset } from './types';
import { Plus, Trash2, Save } from 'lucide-react';

interface MediaSelectorProps {
  presets: MediaPreset[];
  selectedId: string;
  onSelect: (preset: MediaPreset) => void;
  onAddCustom: () => void;
  onDeleteCustom: (id: string) => void;
  showSaveButton?: boolean;
  onSaveCurrent?: () => void;
  isMediaNeededMode?: boolean;
}

export const MediaSelector = ({
  presets,
  selectedId,
  onSelect,
  onAddCustom,
  onDeleteCustom,
  showSaveButton,
  onSaveCurrent,
  isMediaNeededMode = false,
}: MediaSelectorProps) => {
  const labelColor = isMediaNeededMode ? 'text-smoke' : '';
  const activeClasses = isMediaNeededMode
    ? 'bg-warning text-primary-foreground border-warning shadow-md'
    : 'media-button-active';
  const inactiveClasses = isMediaNeededMode
    ? 'bg-secondary text-secondary-foreground border-border hover:bg-warning/10 hover:text-warning hover:border-warning/50'
    : 'media-button-inactive';
  const saveBtnBg = isMediaNeededMode ? 'bg-warning' : 'bg-primary';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className={`dimension-label ${labelColor}`}>Mídia</label>
        {showSaveButton && (
          <button
            onClick={onSaveCurrent}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${saveBtnBg} text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity animate-slide-in`}
          >
            <Save className="w-3.5 h-3.5" />
            Salvar mídia
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <div key={preset.id} className="relative group">
            <button
              onClick={() => onSelect(preset)}
              className={`media-button ${
                selectedId === preset.id ? activeClasses : inactiveClasses
              }`}
            >
              {preset.name}
            </button>
            {preset.isCustom && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteCustom(preset.id);
                }}
                className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground 
                           rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100
                           transition-opacity duration-200 hover:scale-110"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
        <button
          onClick={onAddCustom}
          className={`media-button flex items-center gap-2 ${inactiveClasses}`}
        >
          <Plus className="w-4 h-4" />
          Personalizado
        </button>
      </div>
    </div>
  );
};

