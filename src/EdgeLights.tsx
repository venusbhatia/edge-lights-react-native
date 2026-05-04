import React, { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';

import { SIZES, VARIANTS } from './presets';
import type { EdgeLightsProps } from './types';

export function EdgeLights({
  size = 'large',
  colorVariant = 'colorful',
  duration = 1.96,
  strength = 0.87,
  reverse = false,
  delay = 0,
  borderRadius = 28,
  style,
  children,
}: EdgeLightsProps) {
  const conf = SIZES[size];
  const colors = VARIANTS[colorVariant];

  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    setSize({ width: w, height: h });
  };

  return (
    <View style={[{ position: 'relative' }, style]} onLayout={onLayout}>
      {children}
    </View>
  );
}
