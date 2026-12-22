import { experiences } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import SectionHeading from './SectionHeading';

/**
 * Experience: one row per role, dates on the left and the work on the right.
 * An earlier filmstrip layout is kept at `_backup/ExperienceFilmstrip.tsx`.
 */
const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section">
      <SectionHeading title={t('expTitle')} />

      <ol className="space-y-12">
        {experiences.map((exp) => (
          <li key={`${exp.company}-${exp.period}`} className="grid gap-x-10 gap-y-3 md:grid-cols-[11rem_1fr]">
            <div className="font-label text-sm leading-7 text-outline">
              <p>{exp.period}</p>
              <p>{exp.location}</p>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-on-surface">{exp.role}</h3>
              <p className="mt-1 font-label text-base text-on-surface-variant">{exp.company}</p>
              <p className="mt-4 max-w-[62ch] font-body text-base leading-[1.75] text-on-surface-variant">
                {exp.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
