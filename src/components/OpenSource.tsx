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
 * The bug one pull request fixed. It starts broken; dragging the commit into
 * `main` repairs it. Mount with a `key` per PR so each one starts unmerged.
 */
const Stage = ({ item, visible }: { item: OpenSourceContribution; visible: boolean }) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [merged, setMerged] = useState(false);

  /** `--m` (0 = bug, 1 = fixed) is inherited by both the scene and the rail. */
  const handleProgress = useCallback((progress: number) => {
    ref.current?.style.setProperty('--m', String(progress));
  }, []);

  return (
    <div ref={ref} className="min-w-0" style={{ ['--m' as string]: 0 }}>
      <div aria-hidden="true" className="surface h-60 select-none overflow-hidden">
        <BugScene scene={item.scene} />
      </div>

      {/* Text equivalent of the scene, announced when the switch flips */}
      <p aria-live="polite" className="mt-4 min-h-10 font-label text-sm leading-5 text-on-surface-variant">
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
  );
};

/**
 * OpenSource: every merged pull request in one fixed-height list, with a single
 * stage beside it for the selected one. The list scrolls once it outgrows the
 * stage, so the section stays the same height however many PRs are added.
 */
const OpenSource = () => {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLElement>();
  const [selected, setSelected] = useState(0);
  const current = openSourceContributions[selected];

  if (!current) return null;

  return (
    <section id="open-source" ref={ref} className="section">
      <SectionHeading title={t('ossTitle')} />
      <p className="-mt-3 mb-8 max-w-[60ch] font-body text-lg leading-relaxed text-on-surface-variant">
        {t('ossSubtitle')}
      </p>

      <div className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-10">
        <ul className="max-h-[26rem] self-start divide-y divide-outline-variant/50 overflow-y-auto border-y border-outline-variant/50 [scrollbar-width:thin]">
          {openSourceContributions.map((item, i) => {
            const open = i === selected;
            return (
              <li key={item.url} className="py-4 pr-3">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setSelected(i)}
                  className="group block w-full rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <span
                    className={`block font-headline text-base font-semibold leading-snug group-hover:text-primary ${
                      open ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-1 flex justify-between gap-3 font-label text-sm text-outline">
                    <span className="truncate">
                      {item.repo} #{item.number}
                    </span>
                    <span className="shrink-0">{item.date}</span>
                  </span>
                </button>

                {open && (
                  <div className="mt-3 font-label text-sm">
                    <p className="font-body text-[15px] leading-[1.7] text-on-surface-variant">{item.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-outline">
                      <span>{item.language}</span>
                      <span className="tabular-nums">
                        <span className="text-added">+{item.additions}</span>{' '}
                        <span className="text-removed">-{item.deletions}</span>
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t('ossViewPr')}: ${item.repo} #${item.number}`}
                        onClick={() => trackExternalLink(item.url, `oss:${item.repo}#${item.number}`)}
                        className="text-link ml-auto"
                      >
                        {t('ossViewPr')}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <Stage key={current.url} item={current} visible={visible} />
      </div>
    </section>
  );
};

export default OpenSource;
