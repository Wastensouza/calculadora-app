export interface MediaPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  isCustom?: boolean;
}

export interface PrintDimensions {
  width: number;
  height: number;
}

export interface CalculationResult {
  horizontal: number;
  vertical: number;
  total: number;
  usedArea: number;
  totalArea: number;
  utilizationPercent: number;
  wastePercent: number;
}

export interface OrientationComparison {
  normal: CalculationResult;
  rotated: CalculationResult;
  bestOrientation: 'normal' | 'rotated';
}

export type Orientation = 'horizontal' | 'vertical';
export type PrintShape = 'square' | 'round';

