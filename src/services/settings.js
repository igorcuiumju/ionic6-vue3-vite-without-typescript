import { Preferences } from '@capacitor/preferences';

export const DEFAULT_SETTINGS = Object.freeze({
  theme: 'system',
  language: 'en',
  onboarded: false,
});
const KEY = 'starter.settings.v1';

export async function loadSettings() {
  try {
    const { value } = await Preferences.get({ key: KEY });
    if (!value) return { ...DEFAULT_SETTINGS };
    const saved = JSON.parse(value);
    return {
      theme: ['system', 'light', 'dark'].includes(saved.theme) ? saved.theme : 'system',
      language: ['en', 'ro'].includes(saved.language) ? saved.language : 'en',
      onboarded: saved.onboarded === true,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings) {
  await Preferences.set({ key: KEY, value: JSON.stringify(settings) });
}
