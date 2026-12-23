import { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { personal } from '@/data/content';
import Profile from '@/assets/image/gallery/1.webp';
import AltProfile from '@/assets/image/gallery/3.webp';
import Landscape from '@/assets/image/banner.jpg';
import LeetCodeProfile from './LeetCodeProfile';
import ChessProfile from './ChessProfile';
import GitHubContributions from './GitHubContributions';
import { useTranslation } from '@/context/TranslationContext';
import GalleryOverlay from './GalleryOverlay';
import PersonaScene from './PersonaScene';
import ResumeButton from './ResumeButton';
import { fireConfetti } from './TerminalFX';

/* Clicks within this window count toward the avatar easter-egg streak. */
const STREAK_WINDOW_MS = 600;
const STREAK_TARGET = 5;

/**
 * Hero: banner and avatar, one introduction, the resume, then live stats.
 * Layout inspired by bharath.codes.
 */
const Hero = () => {
  const { t } = useTranslation();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const AVATAR_SIZE = 112; // px  (increased size)
  const OVERLAP = AVATAR_SIZE / 2; // 56px

  // Avatar click-streak easter egg: 5 fast clicks → spin + swap to alt pic.
  // A single (slow) click still just opens the gallery.
  const [eggActive, setEggActive] = useState(false);
  const streakCount = useRef(0);
  const streakTimer = useRef<number | null>(null);

  const handleAvatarClick = () => {
    streakCount.current += 1;
    if (streakTimer.current) window.clearTimeout(streakTimer.current);

    if (streakCount.current >= STREAK_TARGET) {
      // Trigger the egg: close the gallery the earlier clicks opened, then
      // spin + alt pic + confetti, auto-reset after the anim.
      streakCount.current = 0;
      setIsGalleryOpen(false);
      setEggActive(true);
      fireConfetti(80);
      window.setTimeout(() => setEggActive(false), 1200);
      return;
    }

    // Not a streak yet — open the gallery, and decay the counter shortly.
    setIsGalleryOpen(true);
    streakTimer.current = window.setTimeout(() => {
      streakCount.current = 0;
    }, STREAK_WINDOW_MS);
  };

  return (
    <section className="pt-2">
      {/* ── Banner + overlapping avatar ── */}
      <div
        className="relative w-full"
        style={{ paddingBottom: OVERLAP }}
      >
        {/* Landscape banner. Dark hides it: there the same picture is the page's sky */}
        <div className="hero-banner relative h-44 w-full overflow-hidden rounded-card sm:h-56">
          <img
            src={Landscape}
            alt="Banner"
            className="h-full w-full object-cover"
          />
          {/* Persona themes recolour the photo; transparent otherwise */}
          <div className="absolute inset-0 mix-blend-color" style={{ background: 'var(--banner-tint)' }} />
        </div>

        {/* Avatar — half overlapping the banner bottom (clickable gallery trigger).
            5 fast clicks fire the easter egg: spins + swaps to an alt pic. */}
        <div
          className="absolute left-6 cursor-pointer"
          style={{ bottom: 0 }}
          onClick={handleAvatarClick}
          title={t('viewGallery') || 'View Gallery'}
        >
          <img
            src={eggActive ? AltProfile : Profile}
            alt={personal.name}
            style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
            className={`rounded-full border-4 border-background object-cover transition-all duration-700 hover:scale-[1.03] hover:grayscale-0 ${
              eggActive ? 'grayscale-0 animate-[spin_1.2s_ease-in-out]' : 'grayscale'
            }`}
          />
        </div>
      </div>

      {/* ── Introduction ── */}
      <h1 className="mt-6 max-w-3xl text-balance font-headline text-4xl font-extrabold leading-[1.1] tracking-tight text-on-surface sm:text-5xl">
        {t('heroGreeting')}
        {t('heroAccent')}
      </h1>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-label text-base text-on-surface-variant">
        <span>{t('role')}</span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={15} aria-hidden="true" />
          {t('location')}
        </span>
      </p>

      {/* The gap leaves room for the resume page to slide up on hover */}
      <div className="mt-8">
        <ResumeButton />
      </div>

      {/* ── What the active Persona theme refers to; nothing in light and dark ── */}
      <PersonaScene />

      {/* ── Live stats: LeetCode and Chess split the row 50/50 above phones ── */}
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        <LeetCodeProfile />
        <ChessProfile />
        <div className="col-span-full min-w-0">
          <GitHubContributions />
        </div>
      </div>

      {/* ── 3D Gallery Overlay ── */}
      <GalleryOverlay
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </section>
  );
};

export default Hero;
