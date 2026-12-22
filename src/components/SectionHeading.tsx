import { useTheme } from '@/lib/themes';

/**
 * Text cut into ransom-note letters, which needs an element per letter. Hidden
 * from assistive tech, so the parent must carry the text as an `aria-label`.
 */
export const RansomText = ({ text }: { text: string }) => (
  <span aria-hidden="true" className="flex flex-wrap gap-x-3 gap-y-2">
    {text.split(' ').map((word, i) => (
      <span key={i}>
        {[...word].map((letter, j) => (
          <span key={j} className="ransom">
            {letter}
          </span>
        ))}
      </span>
    ))}
  </span>
);

/** Section heading: one plain line. Themes decorate it through `.section-title`. */
const SectionHeading = ({ title }: { title: string }) => {
  if (useTheme().id !== 'p5r') return <h2 className="section-title">{title}</h2>;

  return (
    <h2 className="section-title" aria-label={title}>
      <RansomText text={title} />
    </h2>
  );
};

export default SectionHeading;
