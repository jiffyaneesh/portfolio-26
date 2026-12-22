import { links, personal, socials } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import {
  trackContactClick,
  trackExternalLink,
  trackGithubClick,
  trackLinkedinClick,
} from '@/lib/analytics';
import FlowingMenu from './FlowingMenu';
import SectionHeading from './SectionHeading';

/** Route each social link to its most specific analytics event. */
const trackSocial = (label: string, href: string) => {
  if (label === 'GitHub') trackGithubClick('contact');
  else if (label === 'LinkedIn') trackLinkedinClick();
  else if (label === 'Email') trackContactClick('email');
  else trackExternalLink(href, label);
};

/** Contact: email as the one button, then every profile as a marquee row. */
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

      <div className="surface mt-12 h-[260px] overflow-hidden">
        <FlowingMenu
          items={socials.map((s) => ({
            link: s.href,
            text: s.label,
            handle: s.handle,
            onSelect: () => trackSocial(s.label, s.href),
          }))}
        />
      </div>
    </section>
  );
};

export default Contact;
