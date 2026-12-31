import { useState } from 'react';
import type { ChangeEvent } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

const PAGE_SIZE = 5;

const filterByName = (users: User[], query: string): User[] => {
  const normalizedQuery = query.trim().toLowerCase();
  return users.filter((user) =>
    user.name.toLowerCase().includes(normalizedQuery)
  );
};

interface PaginatedTableProps {
  users: User[];
}

const PaginatedTable = ({ users }: PaginatedTableProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredUsers = filterByName(users, query);
  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  // Si users se achica, la página guardada puede quedar fuera de rango
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visibleUsers = filteredUsers.slice(start, start + PAGE_SIZE);

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setPage(1);
  };

  return (
    <div>
      <label htmlFor="user-filter">Filtrar por nombre</label>
      <input
        id="user-filter"
        type="search"
        value={query}
        onChange={handleQueryChange}
      />

      {visibleUsers.length === 0 ? (
        <p>No hay usuarios para mostrar.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Email</th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <nav aria-label="Paginación">
        <button
          type="button"
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Anterior
        </button>
        <span>
          Página {currentPage} de {pageCount}
        </span>
        <button
          type="button"
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === pageCount}
        >
          Siguiente
        </button>
      </nav>
    </div>
  );
};

export default PaginatedTable;
