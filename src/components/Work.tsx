import { ArrowUpRight } from 'lucide-react';
import { links } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { trackGithubClick } from '@/lib/analytics';
import MagicBento from './MagicBento';
import SectionHeading from './SectionHeading';

/** Work: the animated bento grid. Details and links open in its modal. */
const Work = () => {
  const { t } = useTranslation();

  return (
    <section id="work" className="section">
      <SectionHeading title={t('workTitle')} />

      <MagicBento />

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
    </section>
  );
};

export default Work;
