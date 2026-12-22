import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { links, projects } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { trackGithubClick } from '@/lib/analytics';
import ProjectModal from './ProjectModal';
import SectionHeading from './SectionHeading';

/** Work: a plain grid of projects. Details and links open in the modal. */
const Work = () => {
  const { t } = useTranslation();
  // Which project the modal is showing; null = closed.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="work" className="section">
      <SectionHeading title={t('workTitle')} />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <li key={project.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="surface group flex h-full w-full flex-col overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-left-top"
              />
              <span className="flex flex-1 flex-col gap-1 p-5">
                <span className="font-headline text-lg font-semibold text-on-surface group-hover:text-primary">
                  {project.title}
                </span>
                <span className="font-label text-sm text-outline">{project.tags.slice(0, 3).join(', ')}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <a
        href={links.githubRepos}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGithubClick('work_more')}
        className="text-link mt-8"
      >
        {t('moreGithub')}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>

      <ProjectModal
        isOpen={openIndex !== null}
        index={openIndex ?? 0}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
};

export default Work;
