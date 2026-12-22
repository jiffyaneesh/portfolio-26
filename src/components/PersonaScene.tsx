import { useState } from 'react';
import tower from '@/assets/image/persona/tower.svg';
import tv from '@/assets/image/persona/tv.svg';
import thief from '@/assets/image/persona/thief.svg';
import portrait from '@/assets/image/gallery/1.webp';
import { useTranslation } from '@/context/TranslationContext';
import { useTheme } from '@/lib/themes';
import { RansomText } from './SectionHeading';
import './PersonaScene.css';

/**
 * PersonaScene: tells visitors who never played Persona what the theme is about.
 *
 * Each game gets its best-known image, one plain explanation and one thing to do:
 *   P3R  the tower of the Dark Hour under tonight's real moon; opens the Dark Hour
 *   P4G  the Midnight Channel on a rainy night; glasses clear the fog
 *   P5R  a calling card that turns over
 * Light and dark render nothing.
 *
 * All art is drawn for this site (src/assets/image/persona). Don't swap in game
 * files: ATLUS publishes no licence for reusing them.
 */

const LUNAR_MONTH = 29.530588; // days
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

/** Moon age as a fraction of the lunar month: 0 is new, 0.5 is full. */
const moonPhase = () => {
  const age = (Date.now() - KNOWN_NEW_MOON) / 86_400_000 / LUNAR_MONTH;
  return age - Math.floor(age);
};

/** The moon, lit as it is tonight (seen from the northern hemisphere). */
const Moon = ({ phase }: { phase: number }) => {
  // Lit area: one outer half circle, closed by an ellipse for the terminator.
  const waxing = phase < 0.5;
  const terminator = Math.cos(phase * 2 * Math.PI);
  const outer = `M0 -50A50 50 0 0 ${waxing ? 1 : 0} 0 50`;
  const inner = `A${Math.abs(terminator) * 50} 50 0 0 ${waxing === terminator > 0 ? 0 : 1} 0 -50Z`;
  return (
    <svg viewBox="-50 -50 100 100" className="ps-moon">
      <circle r="50" fill="#123a2c" />
      <path d={outer + inner} fill="#d9ffc9" />
    </svg>
  );
};

const PersonaScene = () => {
  const { id, label } = useTheme();
  const { t } = useTranslation();
  // Theme whose glasses are on / card is turned, so switching theme starts fresh.
  const [onFor, setOnFor] = useState<string | null>(null);
  const on = onFor === id;

  if (id !== 'p3r' && id !== 'p4g' && id !== 'p5r') return null;

  const phase = moonPhase();
  const daysToFull = Math.round(((1.5 - phase) % 1) * LUNAR_MONTH);

  const scene = {
    p3r: {
      about: t('p3About'),
      action: t('p3Action'),
      art: (
        <>
          <Moon phase={phase} />
          <img src={tower} alt="" className="ps-tower" />
          <div className="ps-coffins">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      ),
    },
    p4g: {
      about: t('p4About'),
      action: on ? t('p4Undo') : t('p4Action'),
      art: (
        <div className="ps-tv">
          <div className="ps-screen">
            <img src={portrait} alt="" />
          </div>
          <img src={tv} alt="" className="relative w-full" />
        </div>
      ),
    },
    p5r: {
      about: t('p5About'),
      action: on ? t('p5Undo') : t('p5Action'),
      art: (
        <div className="ps-card">
          <div className="ps-face">
            <img src={thief} alt="" className="w-2/5" />
            <RansomText text="Take your heart" />
          </div>
          <p className="ps-face ps-back">{t('p5Letter')}</p>
        </div>
      ),
    },
  }[id];

  // The Dark Hour takeover lives in App, which listens for this event.
  const act = () =>
    id === 'p3r' ? window.dispatchEvent(new Event('portfolio:darkhour')) : setOnFor(on ? null : id);

  return (
    <aside className="surface mt-14 grid overflow-hidden sm:grid-cols-2" aria-label={label}>
      <div className={`ps-art ${on ? 'is-on' : ''}`} aria-hidden="true">
        {scene.art}
      </div>
      <div className="flex flex-col items-start p-6">
        <h2 className="font-headline text-2xl font-bold text-on-surface">{label}</h2>
        <p className="mb-6 mt-3 leading-relaxed text-on-surface-variant">{scene.about}</p>
        {id === 'p3r' && (
          <p className="mb-6 font-label text-sm text-on-surface-variant">
            {t('p3Moon')} <strong className="text-on-surface">{daysToFull}</strong>
          </p>
        )}
        <button type="button" className="btn mt-auto" onClick={act}>
          {scene.action}
        </button>
        {/* The card's back is art, so read it out when it is turned over. */}
        <p className="sr-only" aria-live="polite">
          {id === 'p5r' && on ? t('p5Letter') : ''}
        </p>
      </div>
    </aside>
  );
};

export default PersonaScene;
