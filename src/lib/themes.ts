/**
 * Shared theme list + helpers.
 *
 * Choosing a theme sets `data-theme` on <html>. Everything visual hangs off that
 * attribute: colour tokens live in `index.css`, and the Persona themes' type,
 * shapes and backdrop art live in `themes.css`. This module only knows which
 * themes exist and which one is active, so the picker and the terminal's
 * `theme` / `persona` / `neofetch` commands can never drift apart.
 */
import { useSyncExternalStore } from 'react';

export type ThemeId = 'dark' | 'light' | 'p3r' | 'p4g' | 'p5r';

export interface Theme {
  id: ThemeId;
  label: string;
  /** Page colour, used for the mobile browser chrome (`theme-color`). */
  bg: string;
  /** Signature colour, used for swatches in the picker and terminal. */
  accent: string;
}

/** First entry is the default. */
export const PALETTE: Theme[] = [
  { id: 'dark', label: 'Dark', bg: '#0d0d24', accent: '#ffb296' },
  { id: 'light', label: 'Light', bg: '#f7f8fa', accent: '#ffffff' },
  { id: 'p3r', label: 'Persona 3 Reload', bg: '#050e26', accent: '#5cd6ff' },
  { id: 'p4g', label: 'Persona 4 Golden', bg: '#ffd91a', accent: '#ffd91a' },
  { id: 'p5r', label: 'Persona 5 Royal', bg: '#0a0a0a', accent: '#ff2b3c' },
];

/** Where the chosen theme id is persisted between visits. */
const STORAGE_KEY = 'portfolio-theme';

/** Look a theme up by id (case-insensitive); undefined if unknown. */
export const findTheme = (id: string): Theme | undefined =>
  PALETTE.find((t) => t.id === id.toLowerCase());

/** The theme to boot with: last chosen if it still exists, else the default. */
export const loadInitialTheme = (): Theme => {
  try {
    return findTheme(localStorage.getItem(STORAGE_KEY) ?? '') ?? PALETTE[0];
  } catch {
    return PALETTE[0]; // storage blocked (private mode)
  }
};

/* A minimal store, so components re-render when the theme changes anywhere. */
let active = loadInitialTheme();
const listeners = new Set<() => void>();

/** Switch theme immediately and remember the choice. */
export const applyTheme = (theme: Theme) => {
  active = theme;
  document.documentElement.dataset.theme = theme.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.bg);
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    /* storage blocked: the theme still applies for this visit */
  }
  listeners.forEach((notify) => notify());
};

/** The active theme, kept in sync with every surface that can change it. */
export const useTheme = (): Theme =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => active
  );
