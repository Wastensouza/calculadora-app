import { useState, useEffect, useMemo, useRef } from 'react';
import { MediaPreset, Orientation, CalculationResult, PrintShape } from './types';
import { MediaSelector } from './MediaSelector';
import { DimensionInput } from './DimensionInput';
import { SpacingInput } from './SpacingInput';
import { OrientationToggle } from './OrientationToggle';
import { ResultDisplay } from './ResultDisplay';
import { PreviewCanvas } from './PreviewCanvas';
import { CustomMediaModal } from './CustomMediaModal';
import { PrintShapeSelector } from './PrintShapeSelector';
import { UtilizationDisplay } from './UtilizationDisplay';
import { OrientationComparison } from './OrientationComparison';
import { ExportButton } from './ExportButton';
import { CalculationModeToggle, CalculationMode } from './CalculationModeToggle';
import { QuantityInput } from './QuantityInput';
import { MediaNeededDisplay } from './MediaNeededDisplay';
import { ActionButtons } from './ActionButtons';
import { CostInput } from './CostInput';
import { CostDisplay } from './CostDisplay';
import { HistoryDrawer, HistoryEntry } from './HistoryDrawer';
import { FlaticonIcon } from './FlaticonIcon';

const DEFAULT_PRESETS: MediaPreset[] = [
  { id: 'a4', name: 'A4', width: 210, height: 297 },
  { id: 'a3', name: 'A3', width: 297, height: 420 },
  { id: 'm2', name: 'Metro²', width: 1000, height: 1000 },
];

const STORAGE_KEY = 'print-calculator-custom-media';
const HISTORY_KEY = 'print-calculator-history';
const HISTORY_MAX = 30;

const calculateResult = (
  mediaWidth: number,
  mediaHeight: number,
  printWidth: number,
  printHeight: number,
  spacing: number,
  orientation: Orientation
): CalculationResult => {
  const effectiveMediaWidth = orientation === 'horizontal'
    ? Math.max(mediaWidth, mediaHeight)
    : Math.min(mediaWidth, mediaHeight);
  const effectiveMediaHeight = orientation === 'horizontal'
    ? Math.min(mediaWidth, mediaHeight)
    : Math.max(mediaWidth, mediaHeight);

  if (printWidth <= 0 || printHeight <= 0) {
    return {
      horizontal: 0,
      vertical: 0,
      total: 0,
      usedArea: 0,
      totalArea: effectiveMediaWidth * effectiveMediaHeight,
      utilizationPercent: 0,
      wastePercent: 100,
    };
  }

  const effectivePrintWidth = printWidth + spacing;
  const effectivePrintHeight = printHeight + spacing;

  const horizontal = Math.floor(effectiveMediaWidth / effectivePrintWidth);
  const vertical = Math.floor(effectiveMediaHeight / effectivePrintHeight);
  const total = horizontal * vertical;

  const usedArea = total * printWidth * printHeight;
  const totalArea = effectiveMediaWidth * effectiveMediaHeight;
  const utilizationPercent = totalArea > 0 ? (usedArea / totalArea) * 100 : 0;
  const wastePercent = 100 - utilizationPercent;

  return { horizontal, vertical, total, usedArea, totalArea, utilizationPercent, wastePercent };
};

interface CalcSnapshot {
  mediaName: string;
  mediaWidth: number;
  mediaHeight: number;
  printWidth: number;
  printHeight: number;
  spacing: number;
  orientation: Orientation;
  printShape: PrintShape;
  desiredQuantity: number;
  mediaCost: number;
  extraCost: number;
  result: CalculationResult;
  rotatedResult: CalculationResult;
  mode: CalculationMode;
}

export const PrintCalculator = () => {
  const [customPresets, setCustomPresets] = useState<MediaPreset[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedPresetId, setSelectedPresetId] = useState<string>('a4');
  const [mediaWidth, setMediaWidth] = useState<number>(210);
  const [mediaHeight, setMediaHeight] = useState<number>(297);
  const [printWidth, setPrintWidth] = useState<number>(0);
  const [printHeight, setPrintHeight] = useState<number>(0);
  const [spacing, setSpacing] = useState<number>(0);
  const [orientation, setOrientation] = useState<Orientation>('vertical');
  const [printShape, setPrintShape] = useState<PrintShape>('square');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [calcMode, setCalcMode] = useState<CalculationMode>('prints-per-media');
  const [desiredQuantity, setDesiredQuantity] = useState<number>(0);
  const [mediaCost, setMediaCost] = useState<number>(0);
  const [extraCost, setExtraCost] = useState<number>(0);
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  // Snapshot of last calculation — Result & Preview reflect this (not live inputs)
  const [snapshot, setSnapshot] = useState<CalcSnapshot | null>(null);

  const mobileResultRef = useRef<HTMLDivElement>(null);

  const allPresets = useMemo(() => [...DEFAULT_PRESETS, ...customPresets], [customPresets]);

  const selectedPreset = useMemo(() =>
    allPresets.find(p => p.id === selectedPresetId) || DEFAULT_PRESETS[0],
    [allPresets, selectedPresetId]
  );

  const dimensionsChanged = useMemo(() => {
    if (!selectedPreset) return false;
    return (
      (mediaWidth !== selectedPreset.width || mediaHeight !== selectedPreset.height) &&
      mediaWidth > 0 &&
      mediaHeight > 0
    );
  }, [selectedPreset, mediaWidth, mediaHeight]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customPresets));
  }, [customPresets]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const handleSelectPreset = (preset: MediaPreset) => {
    setSelectedPresetId(preset.id);
    setMediaWidth(preset.width);
    setMediaHeight(preset.height);
  };

  const handleAddCustomMedia = (name: string, width: number, height: number) => {
    const newPreset: MediaPreset = {
      id: `custom-${Date.now()}`,
      name,
      width,
      height,
      isCustom: true,
    };
    setCustomPresets((prev) => [...prev, newPreset]);
    handleSelectPreset(newPreset);
  };

  const handleSaveCurrentAsCustom = (name: string) => {
    const newPreset: MediaPreset = {
      id: `custom-${Date.now()}`,
      name,
      width: mediaWidth,
      height: mediaHeight,
      isCustom: true,
    };
    setCustomPresets((prev) => [...prev, newPreset]);
    setSelectedPresetId(newPreset.id);
  };

  const handleDeleteCustomMedia = (id: string) => {
    setCustomPresets((prev) => prev.filter((p) => p.id !== id));
    if (selectedPresetId === id) {
      handleSelectPreset(DEFAULT_PRESETS[0]);
    }
  };

  // Empty placeholder result for the initial (un-calculated) display
  const emptyResult: CalculationResult = {
    horizontal: 0, vertical: 0, total: 0, usedArea: 0,
    totalArea: 0, utilizationPercent: 0, wastePercent: 0,
  };

  const isMediaNeededMode = calcMode === 'media-needed';

  const handleCalculate = () => {
    const result = calculateResult(mediaWidth, mediaHeight, printWidth, printHeight, spacing, orientation);
    const rotatedResult = calculateResult(mediaWidth, mediaHeight, printHeight, printWidth, spacing, orientation);

    const snap: CalcSnapshot = {
      mediaName: selectedPreset.name,
      mediaWidth,
      mediaHeight,
      printWidth,
      printHeight,
      spacing,
      orientation,
      printShape,
      desiredQuantity,
      mediaCost,
      extraCost,
      result,
      rotatedResult,
      mode: calcMode,
    };
    setSnapshot(snap);

    // Save to history (skip if no print dimensions)
    if (printWidth > 0 && printHeight > 0) {
      const printsPerMedia = result.total;
      const mediaNeeded = isMediaNeededMode && printsPerMedia > 0 && desiredQuantity > 0
        ? Math.ceil(desiredQuantity / printsPerMedia)
        : 0;
      const mediaCount = isMediaNeededMode ? mediaNeeded : 1;
      const totalCost = (mediaCost + extraCost) * mediaCount;

      const entry: HistoryEntry = {
        id: `h-${Date.now()}`,
        timestamp: Date.now(),
        mode: calcMode,
        mediaName: selectedPreset.name,
        mediaWidth,
        mediaHeight,
        printWidth,
        printHeight,
        spacing,
        orientation,
        printShape,
        desiredQuantity,
        mediaCost,
        extraCost,
        totalPrints: printsPerMedia,
        mediaNeeded,
        utilizationPercent: result.utilizationPercent,
        totalCost,
      };
      setHistory((prev) => [entry, ...prev].slice(0, HISTORY_MAX));
    }

    // Mobile auto-scroll
    setTimeout(() => {
      if (window.innerWidth < 1024) {
        mobileResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleClear = () => {
    setSelectedPresetId('a4');
    setMediaWidth(210);
    setMediaHeight(297);
    setPrintWidth(0);
    setPrintHeight(0);
    setSpacing(0);
    setOrientation('vertical');
    setPrintShape('square');
    setDesiredQuantity(0);
    setMediaCost(0);
    setExtraCost(0);
    setSnapshot(null);
  };

  const handleRestoreHistory = (entry: HistoryEntry) => {
    setCalcMode(entry.mode);
    setMediaWidth(entry.mediaWidth);
    setMediaHeight(entry.mediaHeight);
    setPrintWidth(entry.printWidth);
    setPrintHeight(entry.printHeight);
    setSpacing(entry.spacing);
    setOrientation(entry.orientation);
    setPrintShape(entry.printShape);
    setDesiredQuantity(entry.desiredQuantity);
    setMediaCost(entry.mediaCost);
    setExtraCost(entry.extraCost);

    // Try to match a preset by name; otherwise leave selection alone
    const matched = allPresets.find((p) => p.name === entry.mediaName);
    if (matched) setSelectedPresetId(matched.id);

    // Recompute snapshot
    const result = calculateResult(entry.mediaWidth, entry.mediaHeight, entry.printWidth, entry.printHeight, entry.spacing, entry.orientation);
    const rotatedResult = calculateResult(entry.mediaWidth, entry.mediaHeight, entry.printHeight, entry.printWidth, entry.spacing, entry.orientation);
    setSnapshot({
      mediaName: entry.mediaName,
      mediaWidth: entry.mediaWidth,
      mediaHeight: entry.mediaHeight,
      printWidth: entry.printWidth,
      printHeight: entry.printHeight,
      spacing: entry.spacing,
      orientation: entry.orientation,
      printShape: entry.printShape,
      desiredQuantity: entry.desiredQuantity,
      mediaCost: entry.mediaCost,
      extraCost: entry.extraCost,
      result,
      rotatedResult,
      mode: entry.mode,
    });
  };

  // Reset snapshot when switching modes (each mode has its own context)
  useEffect(() => {
    setSnapshot(null);
  }, [calcMode]);

  // Effective values for Result and Preview = snapshot if available, else empty
  const displayResult = snapshot?.result ?? emptyResult;
  const displayRotated = snapshot?.rotatedResult ?? emptyResult;
  const previewMediaW = snapshot?.mediaWidth ?? mediaWidth;
  const previewMediaH = snapshot?.mediaHeight ?? mediaHeight;
  const previewPrintW = snapshot?.printWidth ?? 0;
  const previewPrintH = snapshot?.printHeight ?? 0;
  const previewSpacing = snapshot?.spacing ?? 0;
  const previewOrientation = snapshot?.orientation ?? orientation;
  const previewShape = snapshot?.printShape ?? printShape;

  const printsPerMedia = displayResult.total;
  const mediaNeeded =
    isMediaNeededMode && printsPerMedia > 0 && (snapshot?.desiredQuantity ?? 0) > 0
      ? Math.ceil((snapshot?.desiredQuantity ?? 0) / printsPerMedia)
      : 0;
  const mediaCountForCost = isMediaNeededMode ? mediaNeeded : 1;
  const printsTotalForCost = isMediaNeededMode ? mediaNeeded * printsPerMedia : printsPerMedia;
  const snapMediaCost = snapshot?.mediaCost ?? 0;
  const snapExtraCost = snapshot?.extraCost ?? 0;

  const ResultBlock = (
    <>
      {isMediaNeededMode ? (
        <MediaNeededDisplay result={displayResult} quantity={snapshot?.desiredQuantity ?? 0} />
      ) : (
        <ResultDisplay result={displayResult} />
      )}
      <UtilizationDisplay result={displayResult} isMediaNeededMode={isMediaNeededMode} />
      <CostDisplay
        mediaCost={snapMediaCost}
        extraCost={snapExtraCost}
        mediaCount={mediaCountForCost}
        printsTotal={printsTotalForCost}
        isMediaNeededMode={isMediaNeededMode}
      />
      <ExportButton
        mediaName={snapshot?.mediaName ?? selectedPreset.name}
        mediaWidth={previewMediaW}
        mediaHeight={previewMediaH}
        printWidth={previewPrintW}
        printHeight={previewPrintH}
        spacing={previewSpacing}
        orientation={previewOrientation}
        printShape={previewShape}
        result={displayResult}
        rotatedResult={displayRotated}
        isMediaNeededMode={isMediaNeededMode}
        desiredQuantity={snapshot?.desiredQuantity ?? 0}
        mediaNeeded={mediaNeeded}
        mediaCost={snapMediaCost}
        extraCost={snapExtraCost}
      />
    </>
  );

  const EmptyResultPlaceholder = (
    <div className="text-center py-12 text-muted-foreground text-sm">
      Preencha os campos e clique em <strong>Calcular</strong> para ver o resultado.
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="relative text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
              isMediaNeededMode ? 'bg-warning/15' : 'bg-primary/10'
            }`}>
              <span className={isMediaNeededMode ? 'text-warning' : 'text-primary'}>
                <FlaticonIcon name="printer" className="w-6 h-6" />
              </span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">
              Calculadora de Impressos
            </h1>
          </div>
          <p className="text-muted-foreground max-w-md mx-auto">
            {isMediaNeededMode
              ? 'Calcule quantas mídias são necessárias para a quantidade desejada'
              : 'Calcule quantos impressos cabem em uma mídia de forma rápida e precisa'}
          </p>

          {/* History button */}
          <div className="mt-4 md:mt-0 md:absolute md:right-0 md:top-0">
            <HistoryDrawer
              history={history}
              onRestore={handleRestoreHistory}
              onDelete={(id) => setHistory((prev) => prev.filter((e) => e.id !== id))}
              onClearAll={() => setHistory([])}
            />
          </div>
        </div>

        {/* Mode toggle */}
        <div className="max-w-xl mx-auto mb-8">
          <CalculationModeToggle mode={calcMode} onChange={setCalcMode} />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border space-y-6">
              <MediaSelector
                presets={allPresets}
                selectedId={selectedPresetId}
                onSelect={handleSelectPreset}
                onAddCustom={() => setIsModalOpen(true)}
                onDeleteCustom={handleDeleteCustomMedia}
                showSaveButton={dimensionsChanged}
                onSaveCurrent={() => setSaveModalOpen(true)}
                isMediaNeededMode={isMediaNeededMode}
              />

              <DimensionInput
                label="Tamanho da Mídia"
                width={mediaWidth}
                height={mediaHeight}
                onWidthChange={setMediaWidth}
                onHeightChange={setMediaHeight}
                isMediaNeededMode={isMediaNeededMode}
              />

              <OrientationToggle
                orientation={orientation}
                onChange={setOrientation}
                isMediaNeededMode={isMediaNeededMode}
              />

              <div className="border-t border-border pt-6">
                <DimensionInput
                  label="Tamanho do Impresso"
                  width={printWidth}
                  height={printHeight}
                  onWidthChange={setPrintWidth}
                  onHeightChange={setPrintHeight}
                  isMediaNeededMode={isMediaNeededMode}
                />
              </div>

              <PrintShapeSelector
                shape={printShape}
                onChange={setPrintShape}
                isMediaNeededMode={isMediaNeededMode}
              />

              <SpacingInput value={spacing} onChange={setSpacing} isMediaNeededMode={isMediaNeededMode} />

              {isMediaNeededMode && (
                <div className="border-t border-border pt-6">
                  <QuantityInput value={desiredQuantity} onChange={setDesiredQuantity} />
                </div>
              )}

              <CostInput
                mediaCost={mediaCost}
                extraCost={extraCost}
                onMediaCostChange={setMediaCost}
                onExtraCostChange={setExtraCost}
                isMediaNeededMode={isMediaNeededMode}
              />

              <div className="border-t border-border pt-6">
                <ActionButtons
                  onCalculate={handleCalculate}
                  onClear={handleClear}
                  isMediaNeededMode={isMediaNeededMode}
                />
              </div>
            </div>

            {/* Orientation Comparison — only in 'prints-per-media' mode, after calculate */}
            {!isMediaNeededMode && snapshot && previewPrintW > 0 && previewPrintH > 0 && (
              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
                <OrientationComparison
                  normalResult={displayResult}
                  rotatedResult={displayRotated}
                  printWidth={previewPrintW}
                  printHeight={previewPrintH}
                />
              </div>
            )}

            {/* Result on mobile — always visible */}
            <div
              ref={mobileResultRef}
              className="lg:hidden bg-card rounded-2xl p-6 shadow-sm border border-border space-y-6"
            >
              {snapshot ? ResultBlock : EmptyResultPlaceholder}
            </div>
          </div>

          {/* Right Column - Preview & Result */}
          <div className="space-y-6">
            {!isMediaNeededMode && (
              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
                <PreviewCanvas
                  mediaWidth={previewMediaW}
                  mediaHeight={previewMediaH}
                  printWidth={previewPrintW}
                  printHeight={previewPrintH}
                  spacing={previewSpacing}
                  orientation={previewOrientation}
                  printShape={previewShape}
                  horizontalCount={displayResult.horizontal}
                  verticalCount={displayResult.vertical}
                />
              </div>
            )}

            {/* Result on desktop — always visible */}
            <div className="hidden lg:block bg-card rounded-2xl p-6 shadow-sm border border-border space-y-6">
              {snapshot ? ResultBlock : EmptyResultPlaceholder}
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Ícones: <a href="https://www.flaticon.com/uicons" target="_blank" rel="noopener noreferrer" className="underline">Uicons by Flaticon</a>
        </p>
      </div>

      <CustomMediaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddCustomMedia}
      />

      <SaveCurrentModal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        width={mediaWidth}
        height={mediaHeight}
        onSave={(name) => {
          handleSaveCurrentAsCustom(name);
          setSaveModalOpen(false);
        }}
      />
    </div>
  );
};

interface SaveCurrentModalProps {
  isOpen: boolean;
  onClose: () => void;
  width: number;
  height: number;
  onSave: (name: string) => void;
}

const SaveCurrentModal = ({ isOpen, onClose, width, height, onSave }: SaveCurrentModalProps) => {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
      setName('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-xl p-6 w-full max-w-md shadow-2xl animate-slide-in">
        <h3 className="text-lg font-semibold mb-2">Salvar nova mídia</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Dimensões: <span className="font-mono text-technical">{width} × {height} mm</span>
        </p>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="dimension-label">Nome da Mídia</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Banner 90x120"
              className="technical-input w-full"
              autoFocus
            />
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={!name.trim()}
              className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

