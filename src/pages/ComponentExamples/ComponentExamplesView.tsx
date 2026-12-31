import Carousel from '../../components/Carousel';
import ComponentExampleCard from './ComponentExampleCard';
import { componentExamples, reviewChecklist } from './componentExamplesData';

const COLUMN_BREAKPOINTS = ['(min-width: 1024px)'];

const ComponentExamplesView = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 space-y-10">
      <Carousel
        title="Ejemplos de componentes"
        items={componentExamples}
        breakpoints={COLUMN_BREAKPOINTS}
        renderItem={(example) => <ComponentExampleCard example={example} />}
      />

      <section>
        <div className="section-head">
          <span className="num">✓</span>
          <h2>Qué verificar en cualquiera de ellos</h2>
        </div>
        <div className="callout">
          <ul className="exercises">
            {reviewChecklist.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default ComponentExamplesView;
