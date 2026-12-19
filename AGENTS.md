# DANA Clone — Expo/React Native demo wallet

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

It is an **unofficial educational demo** of an e-wallet (DANA-style UI) with a fully local simulation: no backend, no real money, no real camera. State is persisted with AsyncStorage. Brand assets are original — never copy official DANA logos/assets.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json` (currently SDK 58, React Native 0.88, React 19.3).
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `npx`/`npm`, not `bun` (`package-lock.json` present, no `bun.lock`).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo start --web        # preview in browser (web output is single-page)
npx expo start --clear      # restart with clean Metro cache after config changes
npx expo lint               # lint (or: npm run lint)
npx tsc --noEmit            # typecheck (or: npm run typecheck)
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
npm run assets              # regenerate PNGs in assets/images from assets/brand SVGs
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Typed routes are enabled (`experiments.typedRoutes`). The generated types in `.expo/types/router.d.ts` only refresh while `expo start` runs; if `tsc` complains about valid hrefs after adding routes, start the dev server once and re-run `tsc`.
- Docs: https://docs.expo.dev/router/introduction.md

### Route map

- `src/app/_layout.tsx` — root `Stack` (`headerShown: false`), loads Plus Jakarta Sans via `useFonts`, holds splash with `SplashScreen.preventAutoHideAsync()`, wraps `SafeAreaProvider` + `WalletProvider`.
- `src/app/(tabs)/_layout.tsx` — headless tabs from `expo-router/ui` (`Tabs`, `TabSlot`, `TabList`, `TabTrigger`) with 4 tabs + center Scan button pushing `/scan`. Uses `TabList asChild` with a custom `DanaTabBar`; `styles.tabSlot` (`flex: 1, minHeight: 0`) is required so ScrollViews inside tabs scroll on web — don't remove it.
- Tab screens: `(tabs)/index.tsx` (Beranda), `promo.tsx`, `riwayat.tsx`, `saya.tsx`.
- Stack flows: `scan`, `bayar-qris` (`?merchant=`), `top-up`, `transfer`, `minta`, `tarik`, `layanan/index`, `layanan/[slug]`, `transaksi/[id]` (`?baru=1` shows success state), `notifikasi`, `ubah-pin`.

## Project conventions

### State (`src/features/wallet/`)

- `types.ts` defines `WalletState`, `WalletAction`, `Transaction`, `AppNotification`, `IconKey`.
- `seed.ts` holds `SCHEMA_VERSION`, `DEMO_PIN = '123456'`, and `createSeedState()`.
- `reducer.ts` is pure: screens pre-generate `id` (`createId('tr')`) and `createdAt` and dispatch actions (`topup`, `transfer`, `withdraw`, `qris`, `payment`, `markRead`, `markAllRead`, `toggleBalance`, `setPin`, `reset`, `hydrate`). Each money action updates balance/points, prepends the transaction and creates a notification with id `ntf_${tx.id}` (receipt links derive the tx id via `.slice(4)`).
- Screens dispatch then `router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } })`. Receipt "Selesai" uses `router.dismissTo('/')` when possible.
- `storage.ts` persists to AsyncStorage key `@dana-clone/wallet`; `provider.tsx` exposes `useWallet()` → `{ state, dispatch, ready, unreadCount, resetWallet }`.
- `selectors.ts` has `findTransaction`, `groupTransactionsByDay`, `getMonthlySummary`.
- New services should be added as config entries in `src/data/catalog.ts` (`SERVICES`); the generic form `layanan/[slug].tsx` handles validation, products, fees and payment.

### UI & styling

- Tokens live in `tailwind.config.js` (colors: `brand-*`, `canvas`, `ink`/`ink-soft`/`ink-muted`/`ink-faint`, `line`, `positive`, `negative`, `warning`; radius `4xl`) and `src/constants/theme.ts` (JS palette, `tonePalette`, `fontFamily`, `gradients`). Prefer tokens over ad-hoc hex values.
- **Typography:** use `AppText` with the `weight` prop (`regular | medium | semibold | bold | extrabold`). Do not rely on Tailwind `font-bold` etc. with custom fonts — `AppText` maps weights to Plus Jakarta Sans families.
- **Never put `className` on `Animated.View`, `LinearGradient`, or third-party `SafeAreaView`** — NativeWind does not apply it reliably there (Animated.View silently drops styles). Use the `style` prop or wrap in a plain `View`. `react-native-svg` components accept props only.
- **Animated values:** create them with `useState(() => new Animated.Value(...))` instead of `useRef(...).current` (React Compiler lint rejects reading refs during render). Use `USE_NATIVE_DRIVER` from `src/lib/animation.ts` for `useNativeDriver`.
- `Sheet` (`src/components/ui/sheet.tsx`) is the bottom-sheet primitive (Modal + slide animation). Don't call `setState` synchronously in `useEffect` (lint: `react-hooks/set-state-in-effect`); `PinSheet` resets by conditionally mounting its body only while `visible`.
- **No `Alert.alert` for UI dialogs** — it is a no-op on react-native-web. Use the `Sheet` component (see `saya.tsx` dialogs for About/Help/Reset) so flows work on web and native.
- Icons come from `lucide-react-native`; map semantic keys in `src/components/ui/icon.tsx` (`ICONS`, `STATUS_ICONS`) and `IconKey` type. Tones via `tonePalette[tone]`.
- Safe area: full-tab screens use `View`/`LinearGradient` + `useSafeAreaInsets` (see `(tabs)/index.tsx`, `saya.tsx`); flow screens use `Screen`, `FlowHeader`. Tab screens add bottom padding from `useTabBarSpace()` in `src/lib/layout.ts` so content clears the absolute tab bar.
- Text inputs: use `TextField`, `AmountInput`, or `SearchInput`; all include `outlineWidth: 0` to hide the browser focus outline on web. Keypad/PIN use `Keypad`, `PinDots`, `PinSheet`.
- Fake QR is generated by `QrCode` (`react-native-svg`) deterministically from a string — purely decorative.
- Web specifics: `app.json` sets `web.output: "single"` (no SSR) and `tailwind.config.js` sets `darkMode: 'class'` to avoid a NativeWind web color-scheme crash. App is light-mode only. Keep `outlineWidth: 0` and web-safe dialogs intact.

### Brand assets

- Source SVGs are in `assets/brand/` (`mark.svg`, `icon.svg`, `adaptive.svg`, `splash.svg`); generated PNGs in `assets/images/` come from `scripts/generate-assets.mjs` (`npm run assets`). Never replace them with official DANA assets.

### Verification

- Always finish with `npm run typecheck` and `npm run lint`.
- For UI changes, verify in a mobile viewport via `npx expo start --web` (e.g. 390×844) and exercise the flow; web dev server first bundle can take a while.
- Native runtime cannot be fully tested here; don't add native code/config without checking Expo docs.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples. This project uses npm: `npx eas-cli@latest build --platform android --profile preview` produces an APK; `--profile production` produces an AAB. Building requires the user's Expo login.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
- Demo PIN is `123456`; keep "Reset Data Demo" restoring the seeded state (balance Rp1.245.000, PIN default, notifications, history) and update `README.md` when behavior changes.
