import { useEffect, useMemo, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import TheoryCard from './TheoryCard';
import type { TheoryTopic } from './theoryData';

const SWIPE_THRESHOLD = 50;

const getColumns = (): number => {
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 768px)').matches) return 2;
  return 1;
};

const useColumns = (): number => {
  const [columns, setColumns] = useState<number>(() => getColumns());

  useEffect(() => {
    const lg = window.matchMedia('(min-width: 1024px)');
    const md = window.matchMedia('(min-width: 768px)');
    const update = () => setColumns(getColumns());

    lg.addEventListener('change', update);
    md.addEventListener('change', update);
    return () => {
      lg.removeEventListener('change', update);
      md.removeEventListener('change', update);
    };
  }, []);

  return columns;
};

interface TheoryCarouselProps {
  title: string;
  topics: TheoryTopic[];
}

const TheoryCarousel = ({ title, topics }: TheoryCarouselProps) => {
  const columns = useColumns();
  const [pageIndex, setPageIndex] = useState(0);
  const [pointerStartX, setPointerStartX] = useState<number | null>(null);

  // Each page holds as many topics as there are visible columns
  const pages = useMemo(() => {
    const result: TheoryTopic[][] = [];
    for (let i = 0; i < topics.length; i += columns) {
      result.push(topics.slice(i, i + columns));
    }
    return result;
  }, [topics, columns]);

  const pageCount = pages.length;
  // Resizing can reduce the page count; keep the index in range
  const currentPage = Math.min(pageIndex, Math.max(pageCount - 1, 0));

  const goToNext = () => setPageIndex((currentPage + 1) % pageCount);
  const goToPrev = () =>
    setPageIndex((currentPage - 1 + pageCount) % pageCount);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setPointerStartX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX === null) return;
    const delta = event.clientX - pointerStartX;
    setPointerStartX(null);
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) goToNext();
    else goToPrev();
  };

  const gridColsClass =
    columns === 3
      ? 'lg:grid-cols-3'
      : columns === 2
      ? 'md:grid-cols-2'
      : 'grid-cols-1';

  return (
    <section
      aria-label={title}
      aria-roledescription="carousel"
      className="space-y-4"
    >
      <div className="section-head">
        <h2>{title}</h2>
      </div>

      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <div
          className="overflow-hidden"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => setPointerStartX(null)}
          style={{ touchAction: 'pan-y' }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {pages.map((page, pageNumber) => (
              <div
                key={pageNumber}
                aria-hidden={pageNumber !== currentPage}
                className={`w-full shrink-0 grid gap-4 p-1 auto-rows-fr ${gridColsClass}`}
              >
                {page.map((topic) => (
                  <TheoryCard key={topic.title} topic={topic} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheoryCarousel;
