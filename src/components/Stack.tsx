import { skillGroups } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import SectionHeading from './SectionHeading';

/** Stack: skills by area, on the same two-column grid as Experience. */
const Stack = () => {
  const { t } = useTranslation();

  return (
    <section id="stack" className="section">
      <SectionHeading title={t('stackTitle')} />

      <dl className="divide-y divide-outline-variant/50">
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
