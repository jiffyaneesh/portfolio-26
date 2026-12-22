import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openSourceContributions, type OpenSourceContribution } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import { useTranslation } from '@/context/TranslationContext';
import { trackExternalLink } from '@/lib/analytics';
import BugScene from './BugScene';
import MergeRail from './MergeRail';
import SectionHeading from './SectionHeading';

/**
 * One pull request: what it fixed on the left, the bug itself on the right.
 * The scene starts broken; dragging the commit into `main` repairs it.
 */
const Contribution = ({ item }: { item: OpenSourceContribution }) => {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [merged, setMerged] = useState(false);

  /** `--m` (0 = bug, 1 = fixed) is inherited by both the scene and the rail. */
  const handleProgress = useCallback((progress: number) => {
    stageRef.current?.style.setProperty('--m', String(progress));
  }, []);

  return (
    <article ref={ref} className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-12">
      <div>
        <p className="break-words font-mono text-[13px] text-outline">
          {item.repo} #{item.number}
        </p>
        <h3 className="mt-3 text-balance font-headline text-2xl font-bold leading-tight tracking-tight text-on-surface">
          {item.title}
        </h3>
        <p className="mt-3 font-body text-[15px] leading-[1.7] text-on-surface-variant">{item.summary}</p>

        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-body text-sm text-outline">
          <span>
            {t('ossMerged')} {item.date}
          </span>
          <span>{item.language}</span>
          <span className="tabular-nums">
            <span className="text-emerald-400">+{item.additions}</span>{' '}
            <span className="text-rose-400">-{item.deletions}</span>
          </span>
        </p>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('ossViewPr')}: ${item.repo} #${item.number}`}
          onClick={() => trackExternalLink(item.url, `oss:${item.repo}#${item.number}`)}
          className="mt-4 inline-flex items-center gap-1 rounded font-body text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          {t('ossViewPr')}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div ref={stageRef} className="min-w-0" style={{ ['--m' as string]: 0 }}>
        <div
          aria-hidden="true"
          className="h-60 select-none overflow-hidden rounded-3xl border border-outline-variant/40"
        >
          <BugScene scene={item.scene} />
        </div>

        {/* Text equivalent of the scene, announced when the switch flips */}
        <p aria-live="polite" className="mt-3 min-h-10 px-1 font-body text-sm leading-5 text-on-surface-variant">
          {merged ? item.after : item.before}
        </p>

        <MergeRail
          branch={item.branch}
          merged={merged}
          onMergedChange={setMerged}
          onProgress={handleProgress}
          visible={visible}
          label={`${t('ossDragToMerge')}: ${item.repo} #${item.number}`}
          mergeLabel={t('ossDragToMerge')}
          undoLabel={t('ossUndoMerge')}
        />
      </div>
    </article>
  );
};

/**
 * OpenSource - merged upstream pull requests, each shown as the bug it fixed.
 * Visitors merge the fix themselves and watch the behaviour change.
 */
const OpenSource = () => {
  const { t, tArray } = useTranslation();

  if (!openSourceContributions.length) return null;

  return (
    <section id="open-source" className="mt-28 scroll-mt-28">
      <SectionHeading
        eyebrow={t('ossEyebrow')}
        title={t('ossTitle')}
        accent={t('ossAccent')}
        accentWords={tArray('ossAccentWords')}
      />

      <p className="-mt-4 mb-12 max-w-2xl font-body text-base italic leading-relaxed text-on-surface-variant">
        {t('ossSubtitle')}
      </p>

      <div className="flex flex-col gap-20">
        {openSourceContributions.map((item) => (
          <Contribution key={`${item.repo}#${item.number}`} item={item} />
        ))}
      </div>
    </section>
  );
};

export default OpenSource;
