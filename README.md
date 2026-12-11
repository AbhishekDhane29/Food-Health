# Food-Health

Mobile-only Expo (React Native) app for **iOS and Android phones**. Web and tablet targets are intentionally out of scope. Primary launch target: **iOS App Store**.

## Stack

- Expo SDK 58 + React Native
- TypeScript (strict)
- Expo Router (`src/app/`)
- ESLint (`eslint-config-expo`) + Prettier
- Design tokens in `src/theme/` (colors with light/dark, spacing, typography)
- EAS Build + Submit (`eas.json`) for App Store / Play distribution

## Project layout

```text
src/
  app/          # Expo Router screens & layouts
  components/   # Shared UI
  theme/        # Design tokens
  lib/          # Utilities
assets/         # Images & fonts
.cursor/skills/ # Agent skills (e.g. Apple HIG)
eas.json        # EAS build + submit profiles
```

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm
- Expo Go on a physical phone, **or** iOS Simulator (macOS) / Android Emulator
- For store builds: Expo account + Apple Developer Program (see [App Store / EAS setup](#app-store--eas-setup-you-must-do-this))

## Setup

```bash
npm install
```

## Bundle identifiers (placeholder — change if needed)

Both platforms currently use:

```text
com.abhishekdhane.foodhealth
```

Set in `app.json` as:

- `expo.ios.bundleIdentifier`
- `expo.android.package`

Change these **before** the first production build if you want a different reverse-DNS id. After the first App Store / Play upload, renaming is painful.

## Run

```bash
npm start                 # Metro targeting Expo Go (--go)
npm run ios               # iOS simulator / device via Expo Go
npm run android           # Android emulator / device via Expo Go
npm run start:dev-client  # Metro for an installed EAS development client build
```

`expo-dev-client` is installed for EAS `development` builds. Default `start` / `ios` / `android` scripts pass `--go` so day-to-day work still opens in **Expo Go**. Use `start:dev-client` only after installing a development-client binary (`npm run build:ios:dev` / `build:android:dev`).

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
npm run eas:config   # prints resolved production iOS EAS config (needs `eas login`; does not start a cloud build)
```

Optional JS bundle export (no native compile):

```bash
npm run export:android
npm run export:ios
```

## EAS build & submit scripts

These require `eas login` and a linked Expo project (see below). They are wired for you; do **not** expect them to work until placeholders are filled.

| Script                          | What it does                                                         |
| ------------------------------- | -------------------------------------------------------------------- |
| `npm run build:ios:dev`         | iOS development client build                                         |
| `npm run build:ios:preview`     | iOS internal preview build                                           |
| `npm run build:ios:prod`        | iOS App Store production build                                       |
| `npm run submit:ios`            | Submit the latest iOS production build to App Store Connect          |
| `npm run build:android:dev`     | Android APK (dev client)                                             |
| `npm run build:android:preview` | Android APK (preview)                                                |
| `npm run build:android:prod`    | Android production AAB                                               |
| `npm run submit:android`        | Submit latest Android production build (Play; needs service account) |

Profiles live in `eas.json` (`development`, `preview`, `production` + `submit.production`).

## App Store / EAS setup (you must do this)

Agents will **not** log into Expo or Apple or run paid/cloud builds for you. Complete these steps on your machine:

### 1. Expo account + project link

1. Create or sign in at [expo.dev](https://expo.dev).
2. From the repo root:

   ```bash
   npx eas-cli login
   npx eas-cli init
   ```

3. `eas init` writes `extra.eas.projectId` (and usually `owner`) into `app.json`. Commit those values — they are intentionally absent until you run init.

### 2. Apple Developer Program

1. Enroll at [developer.apple.com](https://developer.apple.com/programs/) (paid membership).
2. Note your **Team ID** (Membership details) — paste it into `eas.json` → `submit.production.ios.appleTeamId` (replace `REPLACE_WITH_APPLE_TEAM_ID`).

### 3. App Store Connect app record

1. In [App Store Connect](https://appstoreconnect.apple.com) → My Apps → **+** → New App.
2. Use bundle id **`com.abhishekdhane.foodhealth`** (or the id you chose in `app.json`).
3. After creation, open App Information and copy the numeric **Apple ID** (also called Asc App ID) → paste into `eas.json` → `submit.production.ios.ascAppId` (replace `REPLACE_WITH_APP_STORE_CONNECT_APP_ID`).

### 4. First iOS production build + submit

```bash
# Confirm identifiers + EAS project are set
npm run eas:config

# Build for App Store (prompts for Apple credentials / ASC API key on first run)
npm run build:ios:prod

# When the build finishes, submit the latest production artifact
npm run submit:ios
```

Then finish App Store Connect metadata (screenshots, privacy, age rating, etc.) and submit for review in ASC.

### 5. Android submit (optional / later)

`eas.json` includes an Android submit placeholder pointing at `./secrets/google-play-service-account.json` (gitignored). Create a Play Console app + service account when you are ready; until then iOS is the primary path.

## Secrets / gitignore notes

- Do **not** commit Apple API keys, `.p8` files, or Google Play service-account JSON.
- Place Play credentials under `secrets/` (already ignored via common patterns in `.gitignore`; keep service-account JSON out of git).

## Agent skill

Apple Human Interface Guidelines guidance is vendored at [`.cursor/skills/apple-design/`](.cursor/skills/apple-design/) from [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (MIT; see that folder’s `SOURCE.md` and `NOTICE.md`).
