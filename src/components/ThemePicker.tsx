import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Palette, Sun } from 'lucide-react';
import { PALETTE, applyTheme, useTheme, type Theme, type ThemeId } from '@/lib/themes';
import './ThemePicker.css';

/** Dots fan out along the quarter circle from "left of" to "below" the toggle. */
const FAN_RADIUS = 104;
const FAN_STEP = 90 / (PALETTE.length - 1);

/** What each dot shows: an icon for light/dark, the game's number for Persona. */
const DOT_FACE: Record<ThemeId, React.ReactNode> = {
  dark: <Moon size={16} />,
  light: <Sun size={16} />,
  p3r: '3',
  p4g: '4',
  p5r: '5',
};

/**
 * Switch theme behind a View Transition, so text, cards and background all
 * change together under one wipe. The wipe's shape comes from the incoming
 * theme (see `themes.css`). Browsers without the API, and visitors who prefer
 * reduced motion, get an instant switch.
 */
const switchTheme = (theme: Theme) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !document.startViewTransition) {
    applyTheme(theme);
    return;
  }
  document.startViewTransition(() => flushSync(() => applyTheme(theme)));
};

/** ThemePicker - corner toggle that fans out the five themes, plus the page backdrop. */
const ThemePicker = () => {
  const [open, setOpen] = useState(false);
  const active = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on an outside press or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Page background. Persona themes paint their art on this one element. */}
      <div className="theme-backdrop" aria-hidden="true" />

      <div ref={rootRef} className={`theme-picker ${open ? 'is-open' : ''}`}>
        {PALETTE.map((theme, i) => {
          const angle = ((180 - i * FAN_STEP) * Math.PI) / 180;
          return (
            <button
              key={theme.id}
              type="button"
              className="theme-dot"
              style={{
                backgroundColor: theme.accent,
                ['--x' as string]: `${Math.cos(angle) * FAN_RADIUS}px`,
                ['--y' as string]: `${Math.sin(angle) * FAN_RADIUS}px`,
              }}
              onClick={() => {
                setOpen(false);
                if (theme.id !== active.id) switchTheme(theme);
              }}
              aria-label={`${theme.label} theme`}
              aria-pressed={theme.id === active.id}
              title={theme.label}
            >
              {DOT_FACE[theme.id]}
            </button>
          );
        })}

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Choose theme"
          aria-expanded={open}
        >
          <Palette size={18} />
        </button>
      </div>
    </>
  );
};

export default ThemePicker;
