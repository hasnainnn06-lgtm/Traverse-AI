export type BackdropVariant = 'hero' | 'workspace';

export interface SparkSpec {
  id: string;
  top: string;
  left: string;
  size: number;
  dur: number;
  delay: number;
  peakOpacity: number;
  haloBlur: number;
  desktopOnly?: boolean;
}

export interface GoldPalette {
  rimPeak: string;
  rimBright: string;
  rimMid: string;
  rimDeep: string;
  sparkCore: string;
  sparkGlow: string;
}

export const DARK_GOLD_PALETTE: GoldPalette = {
  rimPeak: '#F6D18A',
  rimBright: '#E5BE74',
  rimMid: '#C5A46D',
  rimDeep: '#9A6D2E',
  sparkCore: '#F6D18A',
  sparkGlow: 'rgba(214, 173, 101, 0.45)',
};

export const LIGHT_GOLD_PALETTE: GoldPalette = {
  rimPeak: '#9A6D2E',
  rimBright: '#B88432',
  rimMid: '#C89B4B',
  rimDeep: '#7D541D',
  sparkCore: '#9A6D2E',
  sparkGlow: 'rgba(184, 132, 50, 0.36)',
};

/**
 * Curated delicate golden dust sparks tucked softly along the outer ribbon edges,
 * keeping the central reading area calm and unobstructed.
 */
export const LUMINOUS_SPARKS: readonly SparkSpec[] = [
  { id: 'ul-1', top: '9%', left: '7%', size: 2.2, dur: 6.4, delay: 0.2, peakOpacity: 0.62, haloBlur: 5 },
  { id: 'ul-2', top: '17%', left: '18%', size: 1.8, dur: 7.6, delay: 1.1, peakOpacity: 0.52, haloBlur: 4, desktopOnly: true },
  { id: 'ul-3', top: '14%', left: '34%', size: 2, dur: 6.9, delay: 0.6, peakOpacity: 0.55, haloBlur: 5, desktopOnly: true },
  { id: 'ur-1', top: '14%', left: '74%', size: 2, dur: 7.2, delay: 0.8, peakOpacity: 0.58, haloBlur: 5, desktopOnly: true },
  { id: 'ur-2', top: '24%', left: '89%', size: 2.2, dur: 6.6, delay: 1.6, peakOpacity: 0.6, haloBlur: 5 },
  { id: 'mr-1', top: '56%', left: '93%', size: 1.8, dur: 7.8, delay: 1.2, peakOpacity: 0.5, haloBlur: 4, desktopOnly: true },
  { id: 'lh-1', top: '76%', left: '6%', size: 2.2, dur: 6.8, delay: 0.4, peakOpacity: 0.62, haloBlur: 5 },
  { id: 'lh-2', top: '85%', left: '17%', size: 1.8, dur: 7.5, delay: 1.4, peakOpacity: 0.52, haloBlur: 4 },
  { id: 'lh-3', top: '88%', left: '39%', size: 2, dur: 8.1, delay: 0.9, peakOpacity: 0.54, haloBlur: 5, desktopOnly: true },
  { id: 'lh-4', top: '82%', left: '67%', size: 2.2, dur: 6.5, delay: 1.7, peakOpacity: 0.64, haloBlur: 5 },
  { id: 'lh-5', top: '73%', left: '86%', size: 2, dur: 7.4, delay: 0.7, peakOpacity: 0.58, haloBlur: 5 },
  { id: 'lh-6', top: '90%', left: '92%', size: 1.8, dur: 8.0, delay: 1.9, peakOpacity: 0.5, haloBlur: 4, desktopOnly: true },
];

export function getGoldPalette(isDark: boolean): GoldPalette {
  return isDark ? DARK_GOLD_PALETTE : LIGHT_GOLD_PALETTE;
}

export function getSparksForViewport(isDesktop: boolean): SparkSpec[] {
  if (isDesktop) {
    return [...LUMINOUS_SPARKS];
  }
  return LUMINOUS_SPARKS.filter((spark) => !spark.desktopOnly);
}

export function getBackdropContainerClasses(variant: BackdropVariant): string {
  return variant === 'workspace'
    ? 'opacity-72 dark:opacity-80'
    : 'opacity-100';
}

export function parsePercent(percentValue: string): number {
  const numeric = Number.parseFloat(percentValue.replace('%', '').trim());
  return Number.isFinite(numeric) ? numeric : -1;
}
