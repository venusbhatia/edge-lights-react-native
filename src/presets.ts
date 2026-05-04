import type { EdgeLightsSize, EdgeLightsVariant, SizeConf } from './types';

export const SIZES: Record<EdgeLightsSize, SizeConf> = {
  large: { ringThickness: 5, blur: 9, alphaScale: 1.0, beamRadius: 70 },
  small: { ringThickness: 3, blur: 6, alphaScale: 1.0, beamRadius: 45 },
  line: { ringThickness: 1.5, blur: 1.5, alphaScale: 1.1, beamRadius: 28 },
};

export const VARIANTS: Record<EdgeLightsVariant, [string, string, string, string]> = {
  colorful: ['#ff7a3d', '#ff2e93', '#a855f7', '#3b82f6'],
  mono: ['#ffffff', '#e4e4e7', '#a1a1aa', '#71717a'],
  ocean: ['#22d3ee', '#3b82f6', '#10b981', '#0ea5e9'],
  sunset: ['#f59e0b', '#ef4444', '#ec4899', '#a855f7'],
};
