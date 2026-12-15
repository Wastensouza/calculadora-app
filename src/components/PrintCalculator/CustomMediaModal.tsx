import { useState } from 'react';
import { X } from 'lucide-react';

interface CustomMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, width: number, height: number) => void;
}

export const CustomMediaModal = ({ isOpen, onClose, onSave }: CustomMediaModalProps) => {
  const [name, setName] = useState('');
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);

  const handleSave = () => {
    if (name.trim() && width > 0 && height > 0) {
      onSave(name.trim(), width, height);
      setName('');
      setWidth(0);
      setHeight(0);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-card border border-border rounded-xl p-6 w-full max-w-md shadow-2xl animate-slide-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <h3 className="text-lg font-semibold mb-6">Nova Mídia Personalizada</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="dimension-label">Nome da Mídia</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Banner 90x120"
              className="technical-input w-full"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="dimension-label">Largura</label>
              <div className="relative">
                <input
                  type="number"
                  value={width || ''}
                  onChange={(e) => setWidth(parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="technical-input w-full pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
                  mm
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="dimension-label">Altura</label>
              <div className="relative">
                <input
                  type="number"
                  value={height || ''}
                  onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="technical-input w-full pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">
                  mm
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground 
                         hover:bg-secondary transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={!name.trim() || width <= 0 || height <= 0}
              className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground 
                         hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

