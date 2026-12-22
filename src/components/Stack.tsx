import { skillGroups } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import SkillNetwork from './SkillNetwork';
import SectionHeading from './SectionHeading';

/**
 * Stack: an interactive skill network. Phones get the same skills as a plain
 * list, because the graph needs width; screen readers always get the list.
 */
const Stack = () => {
  const { t } = useTranslation();

  return (
    <section id="stack" className="section">
      <SectionHeading title={t('stackTitle')} />

      <div aria-hidden="true" className="hidden select-none sm:block">
        <SkillNetwork />
      </div>

      <dl className="sm:sr-only divide-y divide-outline-variant/50">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-10 gap-y-1 py-4 first:pt-0 last:pb-0 md:grid-cols-[11rem_1fr]"
          >
            <dt className="font-label text-sm leading-7 text-outline">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-1 font-label text-base font-medium leading-7 text-on-surface">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Stack;
