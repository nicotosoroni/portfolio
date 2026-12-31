import { useState } from 'react';
import { useNavigate } from 'react-router';
import { exerciseData } from './Excercises/Exercises';
import ComponentExamplesView from './ComponentExamples/ComponentExamplesView';
import TheoryView from './Theory/TheoryView';
import '../styles/guide-theme.css';

type TrainingTab = 'ejercicios' | 'teoria' | 'componentes';

const tabs: { id: TrainingTab; label: string }[] = [
  { id: 'ejercicios', label: 'Ejercicios' },
  { id: 'teoria', label: 'Teoría' },
  { id: 'componentes', label: 'Ejemplos de componentes' },
];

const resources: { title: string; description: string }[] = [
  {
    title: '1. Build Real Projects',
    description:
      'Clone popular websites (Airbnb, Netflix, Amazon) components. Build your own portfolio website with a blog and projects showcase.',
  },
  {
    title: '2. Learn Dev Tools',
    description:
      'Master browser DevTools: debugging, inspecting network, profiling performance. Learn Chrome Lighthouse for performance and accessibility audits.',
  },
  {
    title: '3. Code Challenges Platforms',
    description: 'LeetCode Frontend Mentor Codewars HackerRank freeCodeCamp',
  },
  {
    title: '4. Study Design Systems',
    description:
      'Learn how companies like Airbnb or Shopify manage components. Try building your own component library with Storybook.',
  },
  {
    title: '5. Version Control',
    description:
      'Practice Git workflows (merge, rebase, branches). Host your code on GitHub and write meaningful commit messages.',
  },
  {
    title: '6. Collaborate',
    description:
      'Contribute to open-source projects. Pair programming with other developers or study groups.',
  },
  {
    title: '7. Stay Updated',
    description:
      'Follow blogs like CSS-Tricks, Smashing Magazine, React Blog. Subscribe to newsletters like Frontend Focus, React Status, etc.',
  },
  {
    title: '8. Write Clean Code',
    description:
      'Read Robert C. Martin’s Clean Code . Refactor old code and practice readability over cleverness.',
  },
];

const Training = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TrainingTab>('ejercicios');

  const goToHome = () => {
    navigate('/');
  };

  return (
    <div className="guide-theme">
      <main>
        <header className="hero">
          <div className="eyebrow">Entrenamiento · Fullstack</div>
          <h1>
            Training <span>Page</span>
          </h1>
          <p className="lead">This is the training page.</p>
        </header>

        <div className="tabs" role="tablist" aria-label="Secciones de entrenamiento">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className="tab"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'ejercicios' && (
          <div
            role="tabpanel"
            id="panel-ejercicios"
            aria-labelledby="tab-ejercicios"
          >
            {exerciseData.map((topic, index) => (
              <section key={topic.topic} className="category">
                <div className="section-head">
                  <span className="num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2>{topic.topic}</h2>
                </div>
                <div className="cards">
                  {Object.entries(topic.difficulties).map(
                    ([difficulty, exercises]) => (
                      <article key={difficulty}>
                        <h3
                          className={`difficulty ${difficulty.toLowerCase()}`}
                        >
                          {difficulty}
                        </h3>
                        <ul className="exercises">
                          {exercises.map((ex, exIndex) => (
                            <li key={exIndex}>
                              {ex.title !== '' && <strong>{ex.title}: </strong>}
                              {ex.description}
                            </li>
                          ))}
                        </ul>
                      </article>
                    )
                  )}
                </div>
              </section>
            ))}

            <section className="category">
              <div className="section-head">
                <h2>Recursos</h2>
              </div>
              <div className="cards">
                {resources.map((resource) => (
                  <article key={resource.title}>
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'teoria' && (
          <div role="tabpanel" id="panel-teoria" aria-labelledby="tab-teoria">
            <TheoryView />
          </div>
        )}

        {activeTab === 'componentes' && (
          <div
            role="tabpanel"
            id="panel-componentes"
            aria-labelledby="tab-componentes"
          >
            <ComponentExamplesView />
          </div>
        )}

        <footer>
          Entrenamiento para entrevistas técnicas · Practicá cada ejercicio y repasá
          la teoría antes de cada entrevista.
        </footer>
      </main>

      <button
        type="button"
        className="home-fab"
        onClick={goToHome}
        aria-label="Go to home page"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      </button>
    </div>
  );
};
export default Training;
