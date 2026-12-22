import { useRef } from 'react';
import { ArrowUpRight, FileDiff, GitMerge } from 'lucide-react';
import {
  openSourceContributions,
  type OpenSourceContribution,
} from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import { useTranslation } from '@/context/TranslationContext';
import { trackExternalLink } from '@/lib/analytics';
import SectionHeading from './SectionHeading';

/** Subtle dot tint per programming language so each card reads at a glance. */
const LANG_DOT: Record<string, string> = {
  Rust: '#dea584',
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Go: '#00ADD8',
};

/**
 * Single open source pull request card.
 * Uses direct DOM CSS custom properties (`--ox`, `--oy`) for the pointer-tracking
 * spotlight so hover motion stays smooth at 60fps with zero React re-renders.
 */
const ContributionCard = ({
  item,
  index,
  visible,
  mergedLabel,
  viewLabel,
}: {
  item: OpenSourceContribution;
  index: number;
  visible: boolean;
  mergedLabel: string;
  viewLabel: string;
}) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [owner, repoName] = item.repo.split('/');

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--ox', `${e.clientX - rect.left}px`);
    el.style.setProperty('--oy', `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--ox', '50%');
    el.style.setProperty('--oy', '50%');
  };

  return (
    <a
      ref={cardRef}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackExternalLink(item.url, `oss:${item.repo}#${item.number}`)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transitionDelay: visible ? `${index * 90}ms` : '0ms',
        ['--ox' as string]: '50%',
        ['--oy' as string]: '50%',
      }}
      className={`group relative block overflow-hidden rounded-3xl border border-outline-variant/35 bg-surface-container-low/75 p-6 backdrop-blur-md transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-primary/45 hover:bg-surface-container/90 hover:shadow-[0_20px_50px_rgba(0,0,0,0.38),0_0_32px_rgb(var(--primary)/0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      {/* Pointer-tracking ambient spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 ease-smooth group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--ox) var(--oy), rgb(var(--primary) / 0.13), transparent 70%)',
        }}
      />

      {/* Top row: repo identity + PR number + merged status pill */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Animated GitMerge icon badge */}
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-primary transition-transform duration-300 ease-spring group-hover:scale-110 group-hover:rotate-6"
          >
            <GitMerge size={15} strokeWidth={2.2} />
          </span>

          <span className="font-mono text-xs text-outline">
            {owner}
            <span className="mx-0.5 opacity-50">/</span>
            <span className="font-semibold text-on-surface">{repoName}</span>
          </span>

          <span className="rounded-full border border-outline-variant/45 bg-background/50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
            #{item.number}
          </span>
        </div>

        {/* Status + date pills */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-label text-[10px] font-bold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {mergedLabel}
          </span>
          <span className="font-mono text-[11px] text-outline">{item.date}</span>
        </div>
      </div>

      {/* Title + concise engineering summary */}
      <div className="relative z-10 mt-4">
        <h3 className="font-headline text-xl font-bold tracking-tight text-on-surface transition-colors duration-300 group-hover:text-primary sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-2.5 max-w-2xl font-body text-[15px] leading-[1.7] text-on-surface-variant">
          {item.summary}
        </p>
      </div>

      {/* Bottom metadata rail: language pill, diff stats, and animated PR link affordance */}
      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/25 pt-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language pill */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/40 bg-background/40 px-3 py-1 font-mono text-[11px] text-on-surface-variant">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: LANG_DOT[item.language] ?? 'rgb(var(--primary))' }}
            />
            {item.language}
          </span>

          {/* Diff stats pill */}
          <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/35 bg-background/40 px-3 py-1 font-mono text-[11px]">
            <FileDiff size={12} className="text-outline" />
            <span className="text-emerald-400">+{item.additions}</span>
            <span className="text-rose-400">-{item.deletions}</span>
            <span className="text-outline">
              · {item.filesChanged} {item.filesChanged === 1 ? 'file' : 'files'}
            </span>
          </span>
        </div>

        {/* Double-arrow PR link affordance */}
        <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-label text-primary">
          {viewLabel}
          <span
            aria-hidden="true"
            className="relative inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary/10"
          >
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 ease-smooth group-hover:-translate-y-4 group-hover:translate-x-4"
            />
            <ArrowUpRight
              size={13}
              className="absolute -translate-x-4 translate-y-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0 group-hover:translate-y-0"
            />
          </span>
        </span>
      </div>
    </a>
  );
};

/**
 * OpenSource - upstream open source pull requests showcase.
 * Renders merged contributions as curvy, spotlight-lit cards linking directly
 * to each GitHub PR.
 */
const OpenSource = () => {
  const { ref, visible } = useReveal();
  const { t, tArray } = useTranslation();

  if (!openSourceContributions.length) return null;

  return (
    <section id="open-source" ref={ref} className="mt-28">
      <SectionHeading
        eyebrow={t('ossEyebrow')}
        title={t('ossTitle')}
        accent={t('ossAccent')}
        accentWords={tArray('ossAccentWords')}
      />

      <p className="-mt-4 mb-8 max-w-2xl font-body text-base italic leading-relaxed text-on-surface-variant">
        {t('ossSubtitle')}
      </p>

      <div className="flex flex-col gap-5">
        {openSourceContributions.map((item, i) => (
          <ContributionCard
            key={`${item.repo}#${item.number}`}
            item={item}
            index={i}
            visible={visible}
            mergedLabel={t('ossMerged')}
            viewLabel={t('ossViewPr')}
          />
        ))}
      </div>
    </section>
  );
};

export default OpenSource;
