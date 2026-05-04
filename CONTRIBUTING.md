# Contributing

Thanks for your interest in improving Edge Lights.

## Development setup

```bash
git clone https://github.com/venusbhatia/edge-lights-react-native.git
cd edge-lights-react-native
npm install

# Run the example app against the local library
cd example
npm install
npx expo start
```

The example's `package.json` references the parent via `"edge-lights-react-native": "file:.."`, so any change you make in `src/` is picked up by the example after a Metro reload.

## Project layout

```
edge-lights-react-native/
├── src/
│   ├── EdgeLights.tsx    # main component
│   ├── perimeter.ts      # rounded-rect arc-length worklet
│   ├── presets.ts        # size + color variants
│   ├── types.ts          # public TS types
│   └── index.ts          # public API
├── example/              # Expo demo app
└── .github/workflows/    # CI (typecheck on push)
```

## Before opening a PR

1. `npm run typecheck` should pass.
2. If you change rendered output, attach a before/after screenshot or short clip in the PR description.
3. If you add a prop or a preset, update the README's API table and the CHANGELOG under `[Unreleased]`.

## Coding conventions

- Strict TypeScript — no `any`, no implicit returns.
- Worklets that need to run on the UI thread must start with the `'worklet'` directive (see `perimeter.ts`).
- No new runtime deps without discussing first — the library should stay slim.

## Reporting bugs

Open an issue with:
- Platform (iOS / Android / Web) and version
- Reanimated and react-native-svg versions
- A minimal repro snippet
- Screenshot or recording if it's visual

## License

By contributing you agree your contributions are MIT-licensed.
