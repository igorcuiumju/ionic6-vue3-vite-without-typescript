# Architecture

`src/router` defines the onboarding route and tab routes. Each view is an Ionic page, so Ionic can manage its navigation stack. `src/i18n.js` keeps the two example translations together. `src/services/settings.js` owns the Capacitor Preferences key and validates stored values. `src/composables/useSettings.js` exposes the shared settings state and applies the theme and locale. App startup loads settings before mounting to avoid a theme flash.

The web build lives in `dist`. Capacitor copies it into native projects during `cap sync`. The native project folders are versioned and retain a demonstrative app identifier; change it before publishing. Preferences stores only small settings; it is not a database or secure secret store. On web, Preferences uses local storage.

The haptics example checks for a native platform and provides an explanation on web. Add further plugins only when a real example needs them.
