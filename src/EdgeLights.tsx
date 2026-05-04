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
import Svg, {
  Circle,
  Defs,
  FeGaussianBlur,
  Filter,
  G,
  Mask,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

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

  const peakAlpha = Math.min(Math.max(strength, 0), 1.2) * conf.alphaScale;

  const innerRadius = Math.max(borderRadius - conf.ringThickness, 0);
  const innerW = Math.max(width - conf.ringThickness * 2, 0);
  const innerH = Math.max(height - conf.ringThickness * 2, 0);

  return (
    <View style={[{ position: 'relative' }, style]} onLayout={onLayout}>
      {children}
      {width > 0 && height > 0 && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width,
            height,
          }}
        >
          <Svg width={width} height={height}>
            <Defs>
              <Filter id="el-blur" x="-25%" y="-25%" width="150%" height="150%">
                <FeGaussianBlur stdDeviation={conf.blur} />
              </Filter>
              <Mask id="el-ring" maskUnits="userSpaceOnUse">
                <Rect
                  x={0}
                  y={0}
                  width={width}
                  height={height}
                  rx={borderRadius}
                  ry={borderRadius}
                  fill="#fff"
                />
                <Rect
                  x={conf.ringThickness}
                  y={conf.ringThickness}
                  width={innerW}
                  height={innerH}
                  rx={innerRadius}
                  ry={innerRadius}
                  fill="#000"
                />
              </Mask>
              {colors.map((c, i) => (
                <RadialGradient
                  key={i}
                  id={`el-color-${i}`}
                  cx="50%"
                  cy="50%"
                  rx="50%"
                  ry="50%"
                  fx="50%"
                  fy="50%"
                >
                  <Stop offset="0%" stopColor={c} stopOpacity={String(Math.min(peakAlpha, 1))} />
                  <Stop offset="40%" stopColor={c} stopOpacity={String(peakAlpha * 0.5)} />
                  <Stop offset="100%" stopColor={c} stopOpacity="0" />
                </RadialGradient>
              ))}
            </Defs>
            <G mask="url(#el-ring)">
              <G filter="url(#el-blur)">
                <AnimatedCircle r={conf.beamRadius} fill="url(#el-color-0)" animatedProps={props0} />
                <AnimatedCircle r={conf.beamRadius} fill="url(#el-color-1)" animatedProps={props1} />
                <AnimatedCircle r={conf.beamRadius} fill="url(#el-color-2)" animatedProps={props2} />
                <AnimatedCircle r={conf.beamRadius} fill="url(#el-color-3)" animatedProps={props3} />
              </G>
            </G>
            <Rect
              x={0.5}
              y={0.5}
              width={width - 1}
              height={height - 1}
              rx={borderRadius}
              ry={borderRadius}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth={1}
            />
          </Svg>
        </View>
      )}
    </View>
  );
}
