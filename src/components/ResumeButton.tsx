import { ArrowDownToLine } from 'lucide-react';
import resumePage from '@/assets/image/resume-page.jpg';
import { personal } from '@/data/content';
import { useTranslation } from '@/context/TranslationContext';
import { trackResumeDownload } from '@/lib/analytics';

/**
 * ResumeButton - the actual resume, tucked behind its download button.
 *
 * A sliver of page one is always visible above the button; hovering or focusing
 * slides it up for a peek. The page is clipped at the button's top edge, so it
 * reads as a sheet coming out of a sleeve.
 *
 * `resume-page.jpg` is page one of the PDF. After replacing the PDF, rerun:
 *   pdftoppm -jpeg -jpegopt quality=82 -f 1 -l 1 -scale-to-x 360 -scale-to-y -1 \
 *     -singlefile public/pdf/Aneesh_2026.pdf src/assets/image/resume-page
 */
const ResumeButton = () => {
  const { t } = useTranslation();

  return (
    <a
      href={personal.resume}
      download
      onClick={trackResumeDownload}
      className="group relative inline-block pt-5 focus-visible:outline-none"
    >
      {/* Sleeve: sits on the button's top edge and hides the rest of the page */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-12 h-16 overflow-hidden"
      >
        <img
          src={resumePage}
          alt=""
          className="absolute inset-x-5 top-full w-[calc(100%-2.5rem)] -translate-y-4 rounded-t-md ring-1 ring-black/10 transition-transform duration-500 ease-smooth group-hover:-translate-y-12 group-focus-visible:-translate-y-12 motion-reduce:transition-none"
        />
      </span>

      <span className="btn relative group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:-outline-offset-[6px]">
        <ArrowDownToLine size={17} aria-hidden="true" />
        {t('resumeButton')}
      </span>
    </a>
  );
};

export default ResumeButton;
