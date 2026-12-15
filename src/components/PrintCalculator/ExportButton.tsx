import { jsPDF } from 'jspdf';
import { CalculationResult, Orientation, PrintShape } from './types';
import { FlaticonIcon } from './FlaticonIcon';

interface ExportButtonProps {
  mediaName: string;
  mediaWidth: number;
  mediaHeight: number;
  printWidth: number;
  printHeight: number;
  spacing: number;
  orientation: Orientation;
  printShape: PrintShape;
  result: CalculationResult;
  rotatedResult: CalculationResult;
  isMediaNeededMode?: boolean;
  desiredQuantity?: number;
  mediaNeeded?: number;
  mediaCost?: number;
  extraCost?: number;
}

const formatBRL = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const ExportButton = ({
  mediaName,
  mediaWidth,
  mediaHeight,
  printWidth,
  printHeight,
  spacing,
  orientation,
  printShape,
  result,
  rotatedResult,
  isMediaNeededMode = false,
  desiredQuantity = 0,
  mediaNeeded = 0,
  mediaCost = 0,
  extraCost = 0,
}: ExportButtonProps) => {
  const handleExport = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;

    // Theme color depending on mode
    const accent: [number, number, number] = isMediaNeededMode ? [245, 158, 11] : [0, 150, 100];

    // ============ HEADER ============
    doc.setFillColor(...accent);
    doc.rect(0, 0, pageWidth, 18, 'F');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text('Calculadora de Impressos', margin, 12);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(
      isMediaNeededMode ? 'Modo: Mídias Necessárias' : 'Modo: Impressos por Mídia',
      pageWidth - margin,
      12,
      { align: 'right' }
    );

    // Subtitle
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(
      `Gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}`,
      margin,
      26
    );

    let y = 38;

    // ============ Helper: section title ============
    const sectionTitle = (text: string) => {
      doc.setFillColor(245, 245, 245);
      doc.rect(margin, y - 5, pageWidth - margin * 2, 8, 'F');
      doc.setFontSize(11);
      doc.setTextColor(40, 40, 40);
      doc.setFont('helvetica', 'bold');
      doc.text(text, margin + 3, y);
      y += 10;
      doc.setFont('helvetica', 'normal');
    };

    // Helper: key-value row
    const kv = (label: string, value: string, highlight = false) => {
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(label, margin + 3, y);
      if (highlight) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...accent);
      } else {
        doc.setTextColor(40, 40, 40);
      }
      doc.text(value, pageWidth - margin - 3, y, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      y += 7;
    };

    // ============ MEDIA ============
    sectionTitle('Configurações da Mídia');
    kv('Mídia', mediaName);
    kv('Dimensões', `${mediaWidth} × ${mediaHeight} mm`);
    kv('Orientação', orientation === 'horizontal' ? 'Horizontal' : 'Vertical');
    y += 4;

    // ============ PRINT ============
    sectionTitle('Configurações do Impresso');
    kv('Dimensões', `${printWidth} × ${printHeight} mm`);
    kv('Formato', printShape === 'round' ? 'Redondo' : 'Quadrado');
    kv('Espaçamento', `${spacing} mm`);
    y += 4;

    // ============ RESULT ============
    sectionTitle('Resultado');
    if (isMediaNeededMode) {
      kv('Quantidade desejada', `${desiredQuantity} impressos`);
      kv('Impressos por mídia', `${result.total}`);
      kv('Mídias necessárias', `${mediaNeeded}`, true);
      const totalProduced = mediaNeeded * result.total;
      kv('Total produzido', `${totalProduced} impressos`);
      const leftover = totalProduced - desiredQuantity;
      if (leftover > 0) kv('Sobra', `${leftover} impressos`);
    } else {
      kv('Quantidade horizontal', `${result.horizontal}`);
      kv('Quantidade vertical', `${result.vertical}`);
      kv('Total por mídia', `${result.total} impressos`, true);
    }
    y += 4;

    // ============ EFFICIENCY ============
    sectionTitle('Eficiência');
    kv('Aproveitamento', `${result.utilizationPercent.toFixed(1)}%`);
    kv('Desperdício', `${result.wastePercent.toFixed(1)}%`);
    kv('Área utilizada', `${(result.usedArea / 1000000).toFixed(4)} m²`);
    kv('Área total', `${(result.totalArea / 1000000).toFixed(4)} m²`);
    y += 4;

    // ============ COSTS ============
    if (mediaCost > 0 || extraCost > 0) {
      const costPerMedia = mediaCost + extraCost;
      const mediaCount = isMediaNeededMode ? mediaNeeded : 1;
      const totalProduced = isMediaNeededMode ? mediaNeeded * result.total : result.total;
      const totalCost = costPerMedia * mediaCount;
      const costPerPrint = totalProduced > 0 ? totalCost / totalProduced : 0;

      sectionTitle('Custos');
      if (mediaCost > 0) kv('Custo por mídia', formatBRL(mediaCost));
      if (extraCost > 0) kv('Insumos extras / mídia', formatBRL(extraCost));
      kv('Custo total / mídia', formatBRL(costPerMedia));
      kv('Mídias consideradas', `${mediaCount}`);
      kv('Custo total', formatBRL(totalCost), true);
      kv('Custo por impresso', formatBRL(costPerPrint));
      y += 4;
    }

    // ============ ORIENTATION COMPARISON ============
    if (!isMediaNeededMode && printWidth !== printHeight && printWidth > 0 && printHeight > 0) {
      sectionTitle('Comparação de Orientações do Impresso');
      kv(
        `Normal (${printWidth}×${printHeight}mm)`,
        `${result.total} impressos (${result.utilizationPercent.toFixed(1)}%)`
      );
      kv(
        `Rotacionado (${printHeight}×${printWidth}mm)`,
        `${rotatedResult.total} impressos (${rotatedResult.utilizationPercent.toFixed(1)}%)`
      );
      const bestOrientation = result.total >= rotatedResult.total ? 'Normal' : 'Rotacionada';
      const bestTotal = Math.max(result.total, rotatedResult.total);
      kv('Melhor opção', `${bestOrientation} — ${bestTotal} impressos`, true);
    }

    // ============ FOOTER ============
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('Calculadora de Impressos', pageWidth / 2, 287, { align: 'center' });

    doc.save(`calculo-impressos-${Date.now()}.pdf`);
  };

  const bg = isMediaNeededMode ? 'bg-warning hover:bg-warning/90' : 'bg-primary hover:bg-primary/90';

  return (
    <button
      onClick={handleExport}
      disabled={result.total === 0}
      className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-primary-foreground font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${bg}`}
    >
      <FlaticonIcon name="download" />
      Exportar PDF
    </button>
  );
};

