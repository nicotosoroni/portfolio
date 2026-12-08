import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { debuggingData } from './debuggingData';
import type { DebuggingPriority } from './debuggingData';
import '../../styles/guide-theme.css';

const priorityLabels: Record<DebuggingPriority, string> = {
  high: 'Prioridad alta',
  medium: 'Prioridad media',
  low: 'Prioridad complementaria',
};

const ReactDebugging = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [checked, setChecked] = useState<Set<string>>(() => new Set());

  const normalizedQuery = query.trim().toLocaleLowerCase('es');

  const totalItems = useMemo(
    () =>
      debuggingData.reduce((count, category) => count + category.items.length, 0),
    []
  );

  const visibleCategories = useMemo(
    () =>
      debuggingData
        .map((category) => ({
          ...category,
          items: category.items.filter((item) =>
            `${item.title} ${item.summary} ${item.tag}`
              .toLocaleLowerCase('es')
              .includes(normalizedQuery)
          ),
        }))
        .filter((category) => category.items.length > 0),
    [normalizedQuery]
  );

  const toggleItem = (title: string) => {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  const resetChecklist = () => setChecked(new Set());

  return (
    <div className="guide-theme">
      <main>
        <header className="hero">
          <div className="eyebrow">Guía de estudio · Frontend engineering</div>
          <h1>
            React <span>Debugging</span>
          </h1>
          <p className="lead">
            Catálogo de errores y patrones frecuentes en ejercicios de entrevistas
            técnicas. Aprendé a reconocer el síntoma, entender la causa y elegir
            una solución sólida.
          </p>
          <div className="stats">
            <div className="stat">
              <strong>{debuggingData.length}</strong> categorías
            </div>
            <div className="stat">
              <strong>{totalItems}</strong> conceptos
            </div>
            <div className="stat">
              <strong>3</strong> niveles de prioridad
            </div>
          </div>
        </header>

        <div className="toolbar">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar un concepto… (ej. stale closure, keys, effect)"
            aria-label="Buscar un concepto"
          />
          <button type="button" onClick={() => setQuery('')}>
            Limpiar búsqueda
          </button>
          <button type="button" onClick={resetChecklist}>
            Reiniciar checklist
          </button>
        </div>

        <div className="progress-wrap">
          <div className="progress-label">
            <span>Tu progreso de estudio</span>
            <strong>
              {checked.size} / {totalItems} dominados
            </strong>
          </div>
          <progress value={checked.size} max={totalItems} />
        </div>

        {visibleCategories.length === 0 && (
          <p className="empty">Sin resultados.</p>
        )}

        {visibleCategories.map((category) => (
          <section key={category.number} className="category">
            <div className="section-head">
              <span className="num">{category.number}</span>
              <h2>{category.title}</h2>
              <span className={`priority ${category.priority}`}>
                {priorityLabels[category.priority]}
              </span>
            </div>
            <div className="cards">
              {category.items.map((item) => (
                <article key={item.title}>
                  <div className="card-top">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                    <input
                      className="check"
                      type="checkbox"
                      checked={checked.has(item.title)}
                      onChange={() => toggleItem(item.title)}
                      aria-label={`Marcar ${item.title} como dominado`}
                    />
                  </div>
                  <span className="tag">{item.tag}</span>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section>
          <div className="section-head">
            <span className="num">✓</span>
            <h2>Cómo abordar un ejercicio de debugging</h2>
          </div>
          <div className="interview">
            <div>
              <b>1. Identificar</b>¿Qué comportamiento observable es incorrecto?
              ¿En qué condiciones aparece?
            </div>
            <div>
              <b>2. Explicar la causa</b>¿Qué regla de JavaScript o React se está
              incumpliendo o entendiendo mal?
            </div>
            <div>
              <b>3. Corregir</b>¿Cuál es la solución más simple y robusta? ¿Hay
              alternativas válidas?
            </div>
            <div>
              <b>4. Prevenir</b>¿Qué diseño, test, lint rule o patrón evitaría que
              el bug vuelva a aparecer?
            </div>
          </div>
        </section>

        <div className="callout">
          <strong>Fundamentos que conectan muchos de estos bugs:</strong> closures
          de JavaScript, modelo de renderizado de React, identidad referencial,
          inmutabilidad, event loop y ciclo de vida de los efectos. Si dominás
          estos fundamentos, vas a poder deducir muchos errores sin memorizar una
          lista de casos.
        </div>

        <footer>
          Guía de repaso para entrevistas técnicas de React · Marcá cada concepto a
          medida que puedas explicarlo y resolver un ejemplo sin ayuda.
        </footer>
      </main>

      <button
        type="button"
        className="home-fab"
        onClick={() => navigate('/')}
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

export default ReactDebugging;
