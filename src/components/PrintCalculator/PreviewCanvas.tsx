import { useMemo } from 'react';
import { Orientation, PrintShape } from './types';

interface PreviewCanvasProps {
  mediaWidth: number;
  mediaHeight: number;
  printWidth: number;
  printHeight: number;
  spacing: number;
  orientation: Orientation;
  printShape: PrintShape;
  horizontalCount: number;
  verticalCount: number;
}

export const PreviewCanvas = ({
  mediaWidth,
  mediaHeight,
  printWidth,
  printHeight,
  spacing,
  orientation,
  printShape,
  horizontalCount,
  verticalCount,
}: PreviewCanvasProps) => {
  const preview = useMemo(() => {
    // Apply orientation to media
    const displayMediaWidth = orientation === 'horizontal' 
      ? Math.max(mediaWidth, mediaHeight) 
      : Math.min(mediaWidth, mediaHeight);
    const displayMediaHeight = orientation === 'horizontal'
      ? Math.min(mediaWidth, mediaHeight)
      : Math.max(mediaWidth, mediaHeight);

    // Calculate scale to fit preview
    const maxPreviewWidth = 320;
    const maxPreviewHeight = 280;
    
    const scaleX = maxPreviewWidth / displayMediaWidth;
    const scaleY = maxPreviewHeight / displayMediaHeight;
    const scale = Math.min(scaleX, scaleY, 1);

    const scaledMediaWidth = displayMediaWidth * scale;
    const scaledMediaHeight = displayMediaHeight * scale;
    const scaledPrintWidth = printWidth * scale;
    const scaledPrintHeight = printHeight * scale;
    const scaledSpacing = spacing * scale;

    return {
      mediaWidth: scaledMediaWidth,
      mediaHeight: scaledMediaHeight,
      printWidth: scaledPrintWidth,
      printHeight: scaledPrintHeight,
      spacing: scaledSpacing,
      displayMediaWidth,
      displayMediaHeight,
    };
  }, [mediaWidth, mediaHeight, printWidth, printHeight, spacing, orientation]);

  // Calculate centered offset for prints
  const { prints, offset } = useMemo(() => {
    const totalPrintsWidth = horizontalCount * preview.printWidth + (horizontalCount - 1) * preview.spacing;
    const totalPrintsHeight = verticalCount * preview.printHeight + (verticalCount - 1) * preview.spacing;
    
    const offsetX = (preview.mediaWidth - totalPrintsWidth) / 2;
    const offsetY = (preview.mediaHeight - totalPrintsHeight) / 2;

    const items = [];
    for (let row = 0; row < verticalCount; row++) {
      for (let col = 0; col < horizontalCount; col++) {
        items.push({
          x: offsetX + col * (preview.printWidth + preview.spacing),
          y: offsetY + row * (preview.printHeight + preview.spacing),
          key: `${row}-${col}`,
        });
      }
    }
    return { prints: items, offset: { x: offsetX, y: offsetY } };
  }, [horizontalCount, verticalCount, preview]);

  if (!mediaWidth || !mediaHeight) {
    return (
      <div className="preview-container flex items-center justify-center min-h-[300px]">
        <p className="text-muted-foreground text-sm">
          Selecione uma mídia para visualizar
        </p>
      </div>
    );
  }

  const showBorder = spacing === 0;
  const isRound = printShape === 'round';

  return (
    <div className="space-y-3">
      <label className="dimension-label">Visualização</label>
      <div className="preview-container flex flex-col items-center gap-4">
        {/* Media container */}
        <div
          className="relative bg-preview-media rounded-sm shadow-inner transition-all duration-300"
          style={{
            width: preview.mediaWidth,
            height: preview.mediaHeight,
          }}
        >
          {/* Media width label */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono whitespace-nowrap text-technical">
            {preview.displayMediaWidth} mm
          </div>
          
          {/* Media height label */}
          <div 
            className="absolute top-1/2 -left-8 -translate-y-1/2 text-xs font-mono whitespace-nowrap text-technical px-0 py-[4px]"
            style={{ 
              writingMode: 'vertical-rl',
              transform: 'translateY(-50%) rotate(180deg)'
            }}
          >
            {preview.displayMediaHeight} mm
          </div>

          {/* Prints */}
          {prints.map((print) => (
            <div
              key={print.key}
              className={`absolute bg-preview-print transition-all duration-200 ${
                showBorder ? 'border border-white/30' : ''
              }`}
              style={{
                left: print.x,
                top: print.y,
                width: Math.max(preview.printWidth, 4),
                height: Math.max(preview.printHeight, 4),
                borderRadius: isRound ? '50%' : '2px',
              }}
            />
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex gap-6 mt-8 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-preview-media rounded-sm" />
            <span className="text-muted-foreground">Mídia</span>
          </div>
          <div className="flex items-center gap-2">
            <div 
              className={`w-4 h-4 bg-preview-print ${isRound ? 'rounded-full' : 'rounded-sm'}`} 
            />
            <span className="text-muted-foreground">Impresso {isRound ? '(Redondo)' : '(Quadrado)'}</span>
          </div>
        </div>
        
        {printWidth > 0 && printHeight > 0 && (
          <div className="text-xs font-mono text-technical">
            Impresso: {printWidth} × {printHeight} mm
          </div>
        )}
      </div>
    </div>
  );
};

