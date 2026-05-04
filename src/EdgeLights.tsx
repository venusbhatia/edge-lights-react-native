import React, { useEffect, useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Circle } from 'react-native-svg';

import { pointOnPerimeter } from './perimeter';
import { SIZES, VARIANTS } from './presets';
import type { EdgeLightsProps } from './types';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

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
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!width || !height) return;
    progress.value = 0;
    progress.value = withDelay(
      delay * 1000,
      withRepeat(
        withTiming(1, { duration: duration * 1000, easing: Easing.linear }),
        -1,
        false,
      ),
    );
  }, [width, height, duration, delay, progress]);

  const offsets = [-0.075, -0.025, 0.025, 0.075];

  const props0 = useAnimatedProps(() => {
    const dir = reverse ? -1 : 1;
    const t = dir * progress.value + offsets[0];
    const p = pointOnPerimeter(t, width, height, borderRadius);
    return { cx: p.x, cy: p.y };
  });
  const props1 = useAnimatedProps(() => {
    const dir = reverse ? -1 : 1;
    const t = dir * progress.value + offsets[1];
    const p = pointOnPerimeter(t, width, height, borderRadius);
    return { cx: p.x, cy: p.y };
  });
  const props2 = useAnimatedProps(() => {
    const dir = reverse ? -1 : 1;
    const t = dir * progress.value + offsets[2];
    const p = pointOnPerimeter(t, width, height, borderRadius);
    return { cx: p.x, cy: p.y };
  });
  const props3 = useAnimatedProps(() => {
    const dir = reverse ? -1 : 1;
    const t = dir * progress.value + offsets[3];
    const p = pointOnPerimeter(t, width, height, borderRadius);
    return { cx: p.x, cy: p.y };
  });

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
