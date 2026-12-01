import { beforeEach, describe, expect, it, vi } from 'vitest';

const { get, set } = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn() }));
vi.mock('@capacitor/preferences', () => ({ Preferences: { get, set } }));

import { DEFAULT_SETTINGS, loadSettings, saveSettings } from '../../src/services/settings';

describe('settings persistence', () => {
  beforeEach(() => vi.clearAllMocks());

  it('uses defaults when storage is empty', async () => {
    get.mockResolvedValue({ value: null });
    expect(await loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it('rejects invalid stored values without losing valid ones', async () => {
    get.mockResolvedValue({
      value: JSON.stringify({ theme: 'invalid', language: 'ro', onboarded: 'yes' }),
    });
    expect(await loadSettings()).toEqual({ theme: 'system', language: 'ro', onboarded: false });
  });

  it('falls back safely when storage is unavailable', async () => {
    get.mockRejectedValue(new Error('unavailable'));
    expect(await loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it('writes one versioned preference', async () => {
    const settings = { theme: 'dark', language: 'en', onboarded: true };
    await saveSettings(settings);
    expect(set).toHaveBeenCalledWith({
      key: 'starter.settings.v1',
      value: JSON.stringify(settings),
    });
  });
});
