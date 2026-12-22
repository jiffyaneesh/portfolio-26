import { useTheme } from '@/lib/themes';

/**
 * Section heading: one plain line. Themes decorate it through `.section-title`.
 *
 * Persona 5 cuts the title into ransom-note letters, which needs an element per
 * letter. The split copy is hidden from assistive tech, which reads the title
 * from `aria-label` instead of spelling it out.
 */
const SectionHeading = ({ title }: { title: string }) => {
  const ransom = useTheme().id === 'p5r';

  if (!ransom) return <h2 className="section-title">{title}</h2>;

  return (
    <h2 className="section-title" aria-label={title}>
      <span aria-hidden="true" className="flex flex-wrap gap-x-3 gap-y-2">
        {title.split(' ').map((word, i) => (
          <span key={i}>
            {[...word].map((letter, j) => (
              <span key={j} className="ransom">
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h2>
  );
};

export default SectionHeading;
