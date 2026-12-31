import { useMemo } from 'react';
import { highlight } from 'sugar-high';
import type { ComponentExample } from './componentExamplesData';

interface ComponentExampleCardProps {
  example: ComponentExample;
}

const ComponentExampleCard = ({ example }: ComponentExampleCardProps) => {
  const highlightedCode = useMemo(
    () => highlight(example.code.trimEnd(), { lang: 'typescript' }),
    [example.code]
  );

  return (
    <article className="h-full flex flex-col gap-3">
      <h3>{example.title}</h3>
      <p>{example.summary}</p>
      <pre className="code-block" tabIndex={0} aria-label={`Código: ${example.title}`}>
        {/* Safe: the code comes from files in this repository and is escaped */}
        <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
      </pre>
      <ul className="exercises">
        {example.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
};

export default ComponentExampleCard;
