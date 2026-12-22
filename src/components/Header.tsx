import { useEffect, useRef, useState } from 'react';
import { links } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { LANGUAGES, Language } from '@/data/translations';
import { ChevronDown } from 'lucide-react';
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pl-3 pr-[4.5rem] pt-3 lg:px-20">
      <div
        className={`pointer-events-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'rounded-btn border border-outline-variant/60 bg-surface-container-low/90 backdrop-blur-xl'
            : 'rounded-btn border border-transparent'
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          className="font-headline text-lg font-bold tracking-tight text-on-surface"
        >
          Aneesh
        </a>

        {/* Navigation links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="nav-link"
            >
              {t(item.tKey)}
            </a>
          ))}

          <a
            href="https://blogs.aneesh-sharma.me"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLink('https://blogs.aneesh-sharma.me', 'blog')}
            className="nav-link"
          >
            {t('navBlogs')}
          </a>
        </nav>

        {/* Action controls (Language Picker + GitHub Link) */}
        <div className="flex items-center gap-5">
          {/* Language selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-label="Language"
              aria-expanded={dropdownOpen}
              className="nav-link flex items-center gap-1"
            >
              {LANGUAGES.find((l) => l.code === language)?.label || 'EN'}
              <ChevronDown
                size={14}
                className={`opacity-60 transition-transform duration-200 ease-smooth ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 origin-top-right animate-pop-in rounded-xl border border-outline-variant bg-surface-container-highest p-1.5 shadow-floating">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`w-full rounded-lg px-2.5 py-1.5 text-left font-label text-sm hover:bg-on-surface/10 ${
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

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGithubClick('header')}
            className="nav-link"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
