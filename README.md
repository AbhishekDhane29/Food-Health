# Food-Health

Mobile-only Expo (React Native) app for **iOS and Android phones**. Web and tablet targets are intentionally out of scope.

## Stack

- Expo SDK 58 + React Native
- TypeScript (strict)
- Expo Router (`src/app/`)
- ESLint (`eslint-config-expo`) + Prettier
- Design tokens in `src/theme/` (colors with light/dark, spacing, typography)

## Project layout

```text
src/
  app/          # Expo Router screens & layouts
  components/   # Shared UI
  theme/        # Design tokens
  lib/          # Utilities
assets/         # Images & fonts
.cursor/skills/ # Agent skills (e.g. Apple HIG)
```

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm
- Expo Go on a physical phone, **or** iOS Simulator (macOS) / Android Emulator

## Setup

```bash
npm install
```

## Run

```bash
npm start          # Metro + Expo Dev Tools
npm run ios        # open iOS simulator / device
npm run android    # open Android emulator / device
```

Scan the QR code with Expo Go on a phone. Portrait-only; **phones only** (no tablets, no web):

- iOS: `ios.supportsTablet: false`
- Android: config plugin sets `<supports-screens>` (`large`/`xlarge` off, `largestWidthLimitDp=600`) for store filtering; runtime also rejects `DeviceType.TABLET`
- Platforms: `["ios","android"]` only

## Quality checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm run doctor
```

Optional JS bundle export (no native compile):

```bash
npm run export:android
npm run export:ios
```

## Agent skill

Apple Human Interface Guidelines guidance is vendored at [`.cursor/skills/apple-design/`](.cursor/skills/apple-design/) from [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (MIT; see that folder’s `SOURCE.md` and `NOTICE.md`).
