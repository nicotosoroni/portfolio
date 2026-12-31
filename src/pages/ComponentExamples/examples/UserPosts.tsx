import { useEffect, useState } from 'react';

interface Post {
  id: string;
  title: string;
}

type PostsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; posts: Post[] };

const fetchPosts = async (
  userId: string,
  signal: AbortSignal
): Promise<Post[]> => {
  const response = await fetch(`/api/users/${userId}/posts`, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

interface UserPostsProps {
  userId: string;
}

const UserPosts = ({ userId }: UserPostsProps) => {
  const [state, setState] = useState<PostsState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadPosts = async () => {
      setState({ status: 'loading' });
      try {
        const posts = await fetchPosts(userId, controller.signal);
        setState({ status: 'success', posts });
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error' });
      }
    };

    loadPosts();
    return () => controller.abort();
    // attempt no se usa adentro: está para volver a pedir al reintentar
  }, [userId, attempt]);

  if (state.status === 'loading') return <p role="status">Cargando…</p>;

  if (state.status === 'error') {
    return (
      <div role="alert">
        <p>No pudimos cargar las publicaciones.</p>
        <button type="button" onClick={() => setAttempt(attempt + 1)}>
          Reintentar
        </button>
      </div>
    );
  }

  if (state.posts.length === 0) return <p>Todavía no hay publicaciones.</p>;

  return (
    <ul>
      {state.posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
};

export default UserPosts;
