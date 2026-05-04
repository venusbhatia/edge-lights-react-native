import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

export type EdgeLightsSize = 'large' | 'small' | 'line';

export type EdgeLightsVariant = 'colorful' | 'mono' | 'ocean' | 'sunset';

export type EdgeLightsProps = {
  size?: EdgeLightsSize;
  colorVariant?: EdgeLightsVariant;
  duration?: number;
  strength?: number;
  reverse?: boolean;
  delay?: number;
  borderRadius?: number;
  style?: ViewStyle;
  children?: ReactNode;
};

export type SizeConf = {
  ringThickness: number;
  blur: number;
  alphaScale: number;
  beamRadius: number;
};
