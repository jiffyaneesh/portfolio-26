import { personal, socials, links } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from './SectionHeading';
import { useTranslation } from '@/context/TranslationContext';
import FlowingMenu from './FlowingMenu';

import Magnetic from './Magnetic';
import {
  trackContactClick,
  trackGithubClick,
  trackLinkedinClick,
  trackExternalLink,
} from '@/lib/analytics';

/**
 * Contact — a closing invitation with a large primary CTA and a list of
 * social handles rendered as interactive flowing menus.
 */
const Contact = () => {
  const { ref, visible } = useReveal();
  const { t, tArray } = useTranslation();

  const flowingItems = socials.map((s) => {
    // Route each social to the most specific analytics helper by its label.
    const onSelect = () => {
      const label = s.label.toLowerCase();
      if (label.includes('github')) trackGithubClick('contact');
      else if (label.includes('linkedin')) trackLinkedinClick();
      else if (label.includes('email')) trackContactClick('email');
      else trackExternalLink(s.href, s.label);
    };
    return {
      link: s.href,
      text: s.label,
      handle: s.handle,
      onSelect,
    };
  });

  return (
    <section
      id="contact"
      ref={ref}
      className={`mt-28 transition-all duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <SectionHeading
        eyebrow={t('contactEyebrow')}
        title={t('contactTitle')}
        accent={t('contactAccent')}
        accentWords={tArray('contactAccentWords')}
      />

      <p className="max-w-xl font-body text-lg italic leading-relaxed text-on-surface-variant">
        {t('contactDesc')}
      </p>

      {/* Primary CTA */}
      <div className="mt-8">
        <Magnetic strength={0.12}>
          <a
            href={links.email}
            onClick={() => trackContactClick('email')}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-primary-container px-7 py-3.5 font-label text-xs font-bold uppercase tracking-label text-on-primary shadow-[0_10px_28px_rgb(var(--primary)/0.22)] transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgb(var(--primary)/0.32)] active:scale-[0.97]"
          >
            {personal.email}
          </a>
        </Magnetic>
      </div>

      {/* Social rows using interactive FlowingMenu */}
      <div className="mt-12 overflow-hidden rounded-3xl border border-outline-variant/35 bg-surface-container-low/30" style={{ height: '260px', position: 'relative' }}>
        <FlowingMenu
          items={flowingItems}
          textColor="#dee2f5"
          bgColor="transparent"
          marqueeBgColor="rgb(var(--primary))"
          marqueeTextColor="#0e1320"
          borderColor="rgba(222, 226, 245, 0.12)"
          speed={12}
        />
      </div>
    </section>
  );
};

export default Contact;
