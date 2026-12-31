import { useEffect, useState } from 'react';

interface Product {
  id: string;
  name: string;
}

type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; products: Product[] };

const DEBOUNCE_MS = 400;

const fetchProducts = async (
  query: string,
  signal: AbortSignal
): Promise<Product[]> => {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`/api/products?${params}`, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

const DebouncedSearch = () => {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });
  const trimmedQuery = query.trim();

  useEffect(() => {
    if (trimmedQuery === '') {
      setSearch({ status: 'idle' });
      return;
    }

    setSearch({ status: 'loading' });
    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      try {
        const products = await fetchProducts(trimmedQuery, controller.signal);
        setSearch({ status: 'success', products });
      } catch {
        // Si se abortó, ya hay otra búsqueda en curso: no es un error
        if (!controller.signal.aborted) setSearch({ status: 'error' });
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [trimmedQuery]);

  return (
    <div>
      <label htmlFor="product-search">Buscar productos</label>
      <input
        id="product-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div aria-live="polite">
        {search.status === 'loading' && <p>Buscando…</p>}
        {search.status === 'error' && <p>No pudimos completar la búsqueda.</p>}
        {search.status === 'success' && search.products.length === 0 && (
          <p>Sin resultados para “{trimmedQuery}”.</p>
        )}
      </div>

      {search.status === 'success' && (
        <ul>
          {search.products.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DebouncedSearch;
