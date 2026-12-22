import { ArrowUpRight } from 'lucide-react';
import { links, personal, socials } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import {
  trackContactClick,
  trackExternalLink,
  trackGithubClick,
  trackLinkedinClick,
} from '@/lib/analytics';
import SectionHeading from './SectionHeading';

/** Route each social link to its most specific analytics event. */
const trackSocial = (label: string, href: string) => {
  if (label === 'GitHub') trackGithubClick('contact');
  else if (label === 'LinkedIn') trackLinkedinClick();
  else trackExternalLink(href, label);
};

/** Contact: email as the one button, other profiles as a list. */
const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section">
      <SectionHeading title={t('contactTitle')} />

      <p className="max-w-[60ch] font-body text-lg leading-relaxed text-on-surface-variant">
        {t('contactDesc')}
      </p>
      <a href={links.email} onClick={() => trackContactClick('email')} className="btn mt-6">
        {personal.email}
      </a>

      <ul className="mt-12 divide-y divide-outline-variant/50 border-y border-outline-variant/50">
        {socials
          .filter((s) => s.href !== links.email) // the button above covers it
          .map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocial(s.label, s.href)}
                className="group flex items-center gap-4 py-4 font-label text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-semibold text-on-surface group-hover:text-primary">{s.label}</span>
                <span className="ml-auto truncate text-outline">{s.handle}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-outline group-hover:text-primary" />
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
};

export default Contact;
