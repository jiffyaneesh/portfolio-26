import { personal } from '@/data/content';

const Footer = () => (
  <footer className="mt-24 pb-10 font-label text-sm text-outline sm:mt-28">
    © {new Date().getFullYear()} {personal.name}
  </footer>
);

export default Footer;
