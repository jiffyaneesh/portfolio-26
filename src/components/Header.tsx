import { useEffect, useRef, useState } from 'react';
import { personal, links } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { LANGUAGES, Language } from '@/data/translations';
import { Globe, ChevronDown, PenLine } from 'lucide-react';
import Magnetic from './Magnetic';
import { trackGithubClick, trackExternalLink } from '@/lib/analytics';

const navItems = [
  { name: 'About', href: '#about', tKey: 'navAbout' as const },
  { name: 'Work', href: '#work', tKey: 'navWork' as const },
  { name: 'Open Source', href: '#open-source', tKey: 'navOpenSource' as const },
  { name: 'Experience', href: '#experience', tKey: 'navExperience' as const },
  { name: 'Stack', href: '#stack', tKey: 'navStack' as const },
  { name: 'Contact', href: '#contact', tKey: 'navContact' as const },
];

/**
 * Fixed glass header — brand left, nav centre, language picker + external link right.
 */
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const { language, setLanguage, t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  const handleLanguageSelect = (code: Language) => {
    setLanguage(code);
    setDropdownOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <div
        className={`pointer-events-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'rounded-full border border-outline-variant/45 bg-surface-container-low/75 shadow-floating backdrop-blur-xl'
            : 'rounded-full border border-transparent bg-transparent'
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          className="font-headline text-lg font-black tracking-tight text-on-surface transition-opacity duration-200 hover:opacity-90"
        >
          Aneesh<span className="text-primary">.</span>
        </a>

        {/* Navigation links */}
        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="rounded-full px-2.5 py-1 font-label text-[11px] font-bold uppercase tracking-label text-on-surface-variant transition-all duration-200 ease-smooth hover:bg-white/[0.05] hover:text-white"
            >
              {t(item.tKey)}
            </a>
          ))}

          {/* Blogs - distinct pill UI, opens external blog in a new tab */}
          <a
            href="https://blogs.aneesh-sharma.me"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLink('https://blogs.aneesh-sharma.me', 'blog')}
            className="group flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 font-label text-[11px] font-bold uppercase tracking-label text-primary transition-all duration-300 ease-smooth hover:border-primary hover:bg-primary/20 hover:shadow-[0_0_16px_rgb(var(--primary)/0.35)]"
          >
            <PenLine size={12} className="transition-transform duration-300 ease-spring group-hover:-rotate-12" />
            {t('navBlogs')}
          </a>
        </nav>

        {/* Action controls (Language Picker + GitHub Link) */}
        <div className="flex items-center gap-3.5">
          {/* Language selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 rounded-full border border-outline-variant/35 bg-surface-container-low/50 px-2.5 py-1 font-mono text-[10px] text-on-surface-variant transition-all duration-200 ease-smooth hover:border-primary/50 hover:text-white"
            >
              <Globe size={12} className="text-primary" />
              <span>{LANGUAGES.find((l) => l.code === language)?.label || 'EN'}</span>
              <ChevronDown
                size={10}
                className={`opacity-60 transition-transform duration-200 ease-smooth ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-28 origin-top-right animate-pop-in rounded-2xl border border-outline-variant/35 bg-surface-container-high/95 p-1.5 shadow-floating backdrop-blur-xl">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`w-full rounded-xl px-2.5 py-1.5 text-left font-mono text-[10px] transition-colors duration-150 hover:bg-white/10 hover:text-white ${
                      lang.code === language ? 'bg-primary/15 text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {lang.code === 'en' && 'English'}
                    {lang.code === 'ja' && '日本語'}
                    {lang.code === 'es' && 'Español'}
                    {lang.code === 'de' && 'Deutsch'}
                    {lang.code === 'zh' && '中文'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* External link */}
          <Magnetic strength={0.12}>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGithubClick('header')}
              className="rounded-full px-2.5 py-1 font-label text-[11px] font-bold uppercase tracking-label text-primary transition-all duration-300 ease-smooth hover:bg-primary/10 hover:drop-shadow-[0_0_12px_rgb(var(--primary)/0.65)]"
            >
              GitHub ↗
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
};

export default Header;
