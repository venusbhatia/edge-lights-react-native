# Edge Lights — React Native

> An animated multi-color light that runs around the border of any view. Drop-in wrapper. Native + Web. Powered by Reanimated and SVG.

```jsx
<EdgeLights size="large" colorVariant="colorful">
  <YourCard />
</EdgeLights>
```

That's it. Wrap any component, get a slim multi-color glow that travels around its rounded border.

---

## Why

Inspired by [beam.jakubantalik.com](https://beam.jakubantalik.com) and the prompt-input glow you've probably seen on Cursor, v0, Vercel, and elsewhere. There are great web ports — there wasn't a good React Native one. So here it is.

- **Native + Web** — same code path, Expo-friendly
- **GPU-driven** — animation runs on the UI thread via Reanimated worklets, no JS bridge per frame
- **Wrapper API** — measures its child via `onLayout`, no manual sizing
- **Real rounded-rect path** — the light traces actual rounded corners, not an ellipse approximation
- **Tiny** — one component, ~200 lines, no dependencies beyond `react-native-reanimated` and `react-native-svg`

## Install

```bash
npm install edge-lights-react-native react-native-reanimated react-native-svg
# or
yarn add edge-lights-react-native react-native-reanimated react-native-svg
# or
pnpm add edge-lights-react-native react-native-reanimated react-native-svg
```

If you're on bare React Native (not Expo), follow the install instructions for [`react-native-reanimated`](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started) (Babel plugin required) and [`react-native-svg`](https://github.com/software-mansion/react-native-svg#installation).

For Expo, both libraries work out of the box — just `expo install` them.

## Usage

```jsx
import { EdgeLights } from 'edge-lights-react-native';

export function PromptInput() {
  return (
    <EdgeLights size="large" colorVariant="colorful" duration={1.96} strength={0.87} borderRadius={28}>
      <View style={styles.card}>
        <TextInput placeholder="Ask anything..." />
      </View>
    </EdgeLights>
  );
}
```

The wrapper measures its child and renders the light overlay on top — your child stays interactive (`pointerEvents="none"` on the overlay), the wrapper itself adds no padding or margin.

## API

### `<EdgeLights>` props

| Prop           | Type                                         | Default       | What it does                                                                 |
| -------------- | -------------------------------------------- | ------------- | ---------------------------------------------------------------------------- |
| `size`         | `'large' \| 'small' \| 'line'`               | `'large'`     | Ring thickness preset. `line` is a hairline; `large` is a soft band.         |
| `colorVariant` | `'colorful' \| 'mono' \| 'ocean' \| 'sunset'` | `'colorful'`  | 4-color palette used by the traveling cluster.                               |
| `duration`     | `number` (seconds)                           | `1.96`        | One full lap around the border.                                              |
| `strength`     | `number` (0–1.2)                             | `0.87`        | Peak alpha of the gradient cores. Above 1 saturates.                         |
| `reverse`      | `boolean`                                    | `false`       | Reverse the rotation direction.                                              |
| `delay`        | `number` (seconds)                           | `0`           | Delay before the animation starts.                                           |
| `borderRadius` | `number`                                     | `28`          | Should match your child's `borderRadius` — the light traces this arc.        |
| `style`        | `ViewStyle`                                  | —             | Style applied to the wrapper `View`.                                         |
| `children`     | `ReactNode`                                  | —             | The view to wrap. Its measured size determines the perimeter.                |

### Size presets

| Size    | Ring thickness | Blur (stdDev) | Beam radius | Use for                                     |
| ------- | -------------- | ------------- | ----------- | ------------------------------------------- |
| `large` | 5 px           | 9             | 70          | Hero cards, prompt inputs, primary CTAs     |
| `small` | 3 px           | 6             | 45          | Compact controls, list items                |
| `line`  | 1.5 px         | 1.5           | 28          | Crisp hairline accent — almost no blur      |

### Color variants

| Variant    | Palette                                                |
| ---------- | ------------------------------------------------------ |
| `colorful` | warm orange → magenta → purple → blue                  |
| `mono`     | white → light grey → mid grey → dark grey              |
| `ocean`    | cyan → blue → emerald → sky                            |
| `sunset`   | amber → red → pink → purple                            |

You can read the exact hex values from `VARIANTS` if you need to pull the same colors elsewhere.

```ts
import { VARIANTS } from 'edge-lights-react-native';

const [c0, c1, c2, c3] = VARIANTS.colorful;
```

## Recipes

**Match the child's corner radius**

The light traces the perimeter using `borderRadius`. Pass the same value your child uses, otherwise the light will arc through empty space at the corners.

```jsx
const RADIUS = 16;

<EdgeLights borderRadius={RADIUS}>
  <View style={{ borderRadius: RADIUS, /* ... */ }} />
</EdgeLights>
```

**Slow, ambient idle glow**

```jsx
<EdgeLights duration={6} strength={0.5} size="line" />
```

**Reactive: fast, bright while loading**

```jsx
<EdgeLights duration={loading ? 0.9 : 3} strength={loading ? 1 : 0.6} />
```

**Two beams for a denser effect** — wrap twice with opposite directions:

```jsx
<EdgeLights duration={2.4}>
  <EdgeLights duration={3.1} reverse colorVariant="ocean">
    <Card />
  </EdgeLights>
</EdgeLights>
```

## How it works

The component is a single SVG overlay sized to the child's measured bounds. Inside the SVG:

1. A `<Mask>` cuts the visible area down to a thin rounded-rect ring (outer rounded-rect minus inner rounded-rect inset by `ringThickness`).
2. Four `<RadialGradient>`-filled circles travel together along the perimeter, spaced as a tight cluster (offsets `[-0.075, -0.025, 0.025, 0.075]` of the perimeter length).
3. A Gaussian blur softens the cluster so the colors blend.
4. The mask clips the result to the ring — only the slim border zone shows the colors. Card interior stays dark.
5. A faint `rgba(255,255,255,0.10)` outline keeps the card structure visible when the light is on the opposite side.

Position is computed each frame by `pointOnPerimeter(t, w, h, r)` — a worklet that walks the rounded-rect path by arc length, so the cluster traces real corners (not an ellipse).

The animation itself is a single `useSharedValue` driven by `withRepeat(withTiming(...))` — runs entirely on the UI thread.

## Performance

- One `useSharedValue`, four `useAnimatedProps` — each one writes `cx`/`cy` to a native `<Circle>` per frame. No bridge crossings.
- One SVG element per `<EdgeLights>` instance. Cheap.
- No image assets, no shaders, no native modules beyond what `react-native-reanimated` and `react-native-svg` already ship.

Tested running ~60fps on iOS, Android, and web.

## Example app

The `example/` directory contains an Expo demo. To run it:

```bash
cd example
npm install
npx expo start
```

Press `w` for web, `i` for iOS simulator, `a` for Android.

## Roadmap

- [ ] Conic-style mode (multiple colors visible simultaneously around the full ring)
- [ ] Custom palette prop (pass your own array of colors)
- [ ] Pause / resume imperative API
- [ ] Skia backend for higher-fidelity blur

PRs welcome.

## License

[MIT](./LICENSE) © venusbhatia
