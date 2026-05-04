import type { EdgeLightsSize, SizeConf } from './types';

export const SIZES: Record<EdgeLightsSize, SizeConf> = {
  large: { ringThickness: 5, blur: 9, alphaScale: 1.0, beamRadius: 70 },
  small: { ringThickness: 3, blur: 6, alphaScale: 1.0, beamRadius: 45 },
  line: { ringThickness: 1.5, blur: 1.5, alphaScale: 1.1, beamRadius: 28 },
};
