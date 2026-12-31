import { Fragment, useEffect, useMemo, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';

const SWIPE_THRESHOLD = 50;

const countColumns = (breakpoints: readonly string[]): number =>
  1 + breakpoints.filter((query) => window.matchMedia(query).matches).length;

const useColumns = (breakpoints: readonly string[]): number => {
  const [columns, setColumns] = useState(() => countColumns(breakpoints));

  useEffect(() => {
    const queries = breakpoints.map((query) => window.matchMedia(query));
    const update = () => setColumns(countColumns(breakpoints));

    queries.forEach((query) => query.addEventListener('change', update));
    return () => {
      queries.forEach((query) => query.removeEventListener('change', update));
    };
  }, [breakpoints]);

  return columns;
};

interface CarouselProps<Item extends { id: string }> {
  title: string;
  items: readonly Item[];
  /**
   * Media queries that each add one column when they match.
   * Declare it outside the component so the reference stays stable.
   */
  breakpoints: readonly string[];
  renderItem: (item: Item) => ReactNode;
}

const Carousel = <Item extends { id: string }>({
  title,
  items,
  breakpoints,
  renderItem,
}: CarouselProps<Item>) => {
  const columns = useColumns(breakpoints);
  const [pageIndex, setPageIndex] = useState(0);
  const [pointerStartX, setPointerStartX] = useState<number | null>(null);

  // Each page holds as many items as there are visible columns
  const pages = useMemo(() => {
    const result: Item[][] = [];
    for (let i = 0; i < items.length; i += columns) {
      result.push(items.slice(i, i + columns));
    }
    return result;
  }, [items, columns]);

  const pageCount = pages.length;
  // Resizing can reduce the page count; keep the index in range
  const currentPage = Math.min(pageIndex, Math.max(pageCount - 1, 0));

  const goToNext = () => setPageIndex((currentPage + 1) % pageCount);
  const goToPrev = () =>
    setPageIndex((currentPage - 1 + pageCount) % pageCount);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    // The focused element may be on the page that is about to become inert
    event.currentTarget.focus({ preventScroll: true });
    if (event.key === 'ArrowRight') goToNext();
    else goToPrev();
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Dragging with the mouse over code selects text instead of swiping
    const isOverCode = (event.target as Element).closest('pre') !== null;
    if (event.pointerType === 'mouse' && isOverCode) return;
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
        className="carousel rounded-lg outline-none"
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
                inert={pageNumber !== currentPage}
                className="w-full shrink-0 grid gap-4 p-1 auto-rows-fr"
                style={{
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                }}
              >
                {page.map((item) => (
                  <Fragment key={item.id}>{renderItem(item)}</Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
