# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-05-03

### Added
- Initial release of `EdgeLights` wrapper component.
- Three size presets: `large`, `small`, `line`.
- Four color variants: `colorful`, `mono`, `ocean`, `sunset`.
- Props: `size`, `colorVariant`, `duration`, `strength`, `reverse`, `delay`, `borderRadius`, `style`.
- True rounded-rect perimeter tracing via `pointOnPerimeter` worklet.
- SVG ring mask + Gaussian blur for soft slim border glow.
- Expo example app under `example/`.
