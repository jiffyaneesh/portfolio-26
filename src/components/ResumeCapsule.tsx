import { useRef } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { personal } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { trackResumeDownload } from '@/lib/analytics';
import Magnetic from './Magnetic';

/**
 * ResumeCapsule - tactile, curvy pill CTA replacing the plain text resume link.
 *
 * Interaction choreography:
 * - Pointer-tracking rim sheen: updates `--rx` / `--ry` CSS custom properties
 *   directly on the anchor element so hover light tracks smoothly at 60fps
 *   without triggering React re-renders.
 * - Rolling label swap: resting copy slides up on hover to reveal the actual
 *   PDF filename (`Aneesh_2026.pdf`), giving immediate affordance.
 * - Double-arrow glide: the outbound arrow exits top-right while a twin enters
 *   from bottom-left with a custom ease-out curve.
 * - Tactile spring press (`active:scale-[0.97]`) and full `prefers-reduced-motion`
 *   fallback.
 */
const ResumeCapsule = () => {
  const { t } = useTranslation();
  const capsuleRef = useRef<HTMLAnchorElement>(null);

  /** Update local light coordinates directly on the DOM node (zero re-renders). */
  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = capsuleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--ry', `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const el = capsuleRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '50%');
    el.style.setProperty('--ry', '50%');
  };

  return (
    <Magnetic strength={0.14}>
      <a
        ref={capsuleRef}
        href={personal.resume}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackResumeDownload}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${t('resumeButton')} (PDF)`}
        className="resume-capsule group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full border border-primary/25 bg-surface-container-low/80 py-2 pl-2.5 pr-4 backdrop-blur-md transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-primary/55 hover:bg-surface-container/90 hover:shadow-[0_12px_32px_rgb(var(--primary)/0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]"
        style={{
          ['--rx' as string]: '50%',
          ['--ry' as string]: '50%',
        }}
      >
        {/* Pointer-tracking ambient sheen inside the pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 ease-smooth group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(110px circle at var(--rx) var(--ry), rgb(var(--primary) / 0.22), transparent 72%)',
          }}
        />

        {/* Animated circular document emblem */}
        <span
          aria-hidden="true"
          className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/15 text-primary transition-transform duration-300 ease-spring group-hover:scale-105 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-on-primary"
        >
          <FileText size={16} strokeWidth={2.2} />
        </span>

        {/* Rolling vertical label: localized CTA rests, PDF filename glides up on hover */}
        <span className="relative z-10 flex flex-col text-left">
          <span className="relative block h-4 overflow-hidden">
            <span className="block font-label text-[11px] font-bold uppercase tracking-label text-on-surface transition-transform duration-300 ease-smooth group-hover:-translate-y-full">
              {t('resumeButton')}
            </span>
            <span
              aria-hidden="true"
              className="block font-mono text-[11px] font-semibold tracking-tight text-primary transition-transform duration-300 ease-smooth group-hover:-translate-y-full"
            >
              Aneesh_2026.pdf
            </span>
          </span>
          <span className="font-mono text-[10px] text-outline transition-colors duration-300 group-hover:text-on-surface-variant">
            PDF · 2026
          </span>
        </span>

        {/* Double-arrow portal: outbound arrow leaves top-right, twin enters bottom-left */}
        <span
          aria-hidden="true"
          className="relative z-10 ml-1 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-outline-variant/40 bg-background/50 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/15"
        >
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 ease-smooth group-hover:-translate-y-5 group-hover:translate-x-5"
          />
          <ArrowUpRight
            size={14}
            className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-smooth group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      </a>
    </Magnetic>
  );
};

export default ResumeCapsule;
