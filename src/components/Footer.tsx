import { useTranslation } from '@/context/TranslationContext';
import { personal } from '@/data/content';
import { useTheme } from '@/lib/themes';

const Footer = () => {
  const { t } = useTranslation();
  const isPersona = useTheme().label.startsWith('Persona');

  return (
    <footer className="mt-24 pb-10 font-label text-sm text-outline sm:mt-28">
      <p>
        © {new Date().getFullYear()} {personal.name}
      </p>
      {isPersona && <p className="mt-2">{t('personaCredit')}</p>}
    </footer>
  );
};

export default Footer;
