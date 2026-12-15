import type { ServiceDivisionId } from './servicesData';

export type ThemeMode = 'pearl' | 'midnight';

export const DEFAULT_THEME_MODE: ThemeMode = 'midnight';
export const THEME_STORAGE_KEY = 'kk_theme_mode_v2';

export function parseThemeMode(raw: string | null | undefined): ThemeMode {
  if (raw === 'pearl') return 'pearl';
  return 'midnight';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'pearl' ? 'midnight' : 'pearl';
}

export interface ThemeMeta {
  currentName: string;
  switchToLabel: string;
  shortButtonLabel: string;
}

export function getThemeMeta(mode: ThemeMode): ThemeMeta {
  if (mode === 'midnight') {
    return {
      currentName: 'Original Midnight Navy',
      switchToLabel: 'Switch to Pearl Bright theme',
      shortButtonLabel: 'Bright',
    };
  }
  return {
    currentName: 'Pearl Bright',
    switchToLabel: 'Switch to Original Navy theme',
    shortButtonLabel: 'Original',
  };
}

export function getDivisionAccentForTheme(id: ServiceDivisionId, mode: ThemeMode): string {
  if (mode === 'midnight') {
    switch (id) {
      case 'data':
        return '#00D4FF';
      case 'web':
        return '#E2B857';
      case 'languages':
        return '#38BDF8';
      case 'media':
        return '#F3D36B';
    }
  }

  switch (id) {
    case 'data':
      return '#0D5BFF';
    case 'web':
      return '#D97706';
    case 'languages':
      return '#0891B2';
    case 'media':
      return '#D97706';
  }
}
