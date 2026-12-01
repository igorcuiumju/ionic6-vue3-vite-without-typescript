# Ionic Vue Capacitor Starter (JavaScript)

A small starting point for web, iOS, and Android apps with Ionic 9, Vue 3, Vite 8, and Capacitor 9. It includes tab navigation, onboarding, English and Romanian translations, light and dark themes, persistent settings, and a haptics example.

## Requirements

- Node.js 24 or newer
- npm
- Xcode 27 or newer for iOS; Android Studio 2026.1.4 or newer for Android

## Quick start

```sh
git clone https://github.com/igorcuiumju/ionic6-vue3-vite-without-typescript.git
cd ionic6-vue3-vite-without-typescript
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` and `npm run preview` to check the production web build.

## Native apps

The repository includes Capacitor iOS and Android projects. Replace the example app identifier `com.example.ionicvuestarter`, display name, icons, and splash screen before publishing an app. To copy web changes into the native projects:

```sh
npm run cap:sync
npx cap open ios      # macOS and Xcode
npx cap open android  # Android Studio
```

The `ios/` and `android/` directories are versioned; generated web assets and build products are ignored. Capacitor 9 requires Node.js 24+, Xcode 27+ and iOS 16+ for iOS, or Android Studio 2026.1.4+ and Android SDK 37 for Android. The included privacy manifest declares the Preferences plugin's UserDefaults access reason. Review it again when adding plugins.

## Quality checks

```sh
npm run lint
npm run format:check
npm test
npm run build
```

See [architecture](docs/ARCHITECTURE.md) for the application layout and [contributing](CONTRIBUTING.md) to help improve the starter.

## License

MIT. See [LICENSE](LICENSE).
