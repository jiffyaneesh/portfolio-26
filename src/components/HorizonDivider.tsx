import { useTheme } from '@/lib/themes';

export type NightStage = 'dusk' | 'stars' | 'midnight' | 'deep' | 'predawn' | 'dawn';

interface HorizonDividerProps {
  /** 24-hour timestamp marking where in the night this section sits. */
  time: string;
  /** Short poetic label for the sky phase at this scroll depth. */
  phase: string;
  /** Controls the tiny celestial glyph resting on the horizon line. */
  stage: NightStage;
}

/**
 * Minimal celestial mark sitting on the horizon rule:
 * - dusk / dawn: half-disc resting on the horizon line
 * - predawn: faint rising arc
 * - stars / midnight / deep: 4-point star or zenith dot
 */
const CelestialMark = ({ stage }: { stage: NightStage }) => {
  if (stage === 'dusk' || stage === 'dawn') {
    return (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
        <path d="M3 9A5 5 0 0 1 13 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="0.5" y1="9" x2="15.5" y2="9" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      </svg>
    );
  }

  if (stage === 'predawn') {
    return (
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
        <path d="M4.5 9A3.5 3.5 0 0 1 11.5 9" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity="0.85" />
        <line x1="1" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      </svg>
    );
  }

  if (stage === 'midnight') {
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M6 1L7.1 4.9L11 6L7.1 7.1L6 11L4.9 7.1L1 6L4.9 4.9L6 1Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <circle cx="5" cy="5" r="2" fill="currentColor" opacity={stage === 'deep' ? 0.65 : 0.9} />
    </svg>
  );
};

/**
 * HorizonDivider — dark-theme-only section separator that tracks the time of
 * night as the visitor scrolls from the dusk banner to the dawn footer.
 * Hidden in light and Persona themes so their layouts stay untouched.
 */
const HorizonDivider = ({ time, phase, stage }: HorizonDividerProps) => {
  if (useTheme().id !== 'dark') return null;

  return (
    <div className={`horizon-divider horizon-divider--${stage}`} aria-hidden="true">
      <span className="horizon-divider__rule" />
      <span className="horizon-divider__badge">
        <span className="horizon-divider__mark">
          <CelestialMark stage={stage} />
        </span>
        <span className="horizon-divider__time">{time}</span>
        <span className="horizon-divider__sep">·</span>
        <span className="horizon-divider__phase">{phase}</span>
      </span>
      <span className="horizon-divider__rule" />
    </div>
  );
};

export default HorizonDivider;
