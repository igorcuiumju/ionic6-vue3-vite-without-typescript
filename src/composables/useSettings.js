import { reactive, readonly } from 'vue';
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from '../services/settings';
import { i18n } from '../i18n';

const state = reactive({ ...DEFAULT_SETTINGS, ready: false, error: false });

function applyTheme() {
  const dark =
    state.theme === 'dark' ||
    (state.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('ion-palette-dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

export async function initializeSettings() {
  Object.assign(state, await loadSettings());
  i18n.global.locale.value = state.language;
  applyTheme();
  state.ready = true;
}

export function useSettings() {
  async function updateSettings(patch) {
    const previous = { theme: state.theme, language: state.language, onboarded: state.onboarded };
    Object.assign(state, patch);
    i18n.global.locale.value = state.language;
    applyTheme();
    try {
      await saveSettings({
        theme: state.theme,
        language: state.language,
        onboarded: state.onboarded,
      });
      state.error = false;
      return true;
    } catch {
      Object.assign(state, previous);
      i18n.global.locale.value = state.language;
      applyTheme();
      state.error = true;
      return false;
    }
  }
  return { settings: readonly(state), updateSettings };
}
