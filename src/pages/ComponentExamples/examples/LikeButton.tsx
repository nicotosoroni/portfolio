import { useState } from 'react';

interface LikeState {
  liked: boolean;
  count: number;
}

const toggleLike = ({ liked, count }: LikeState): LikeState => ({
  liked: !liked,
  count: liked ? count - 1 : count + 1,
});

const saveLike = async (postId: string, liked: boolean): Promise<void> => {
  const response = await fetch(`/api/posts/${postId}/like`, {
    method: liked ? 'PUT' : 'DELETE',
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
};

interface LikeButtonProps {
  postId: string;
  initialLike: LikeState;
}

const LikeButton = ({ postId, initialLike }: LikeButtonProps) => {
  const [like, setLike] = useState(initialLike);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleClick = async () => {
    const previousLike = like;
    const optimisticLike = toggleLike(like);

    setLike(optimisticLike);
    setIsSaving(true);
    setHasError(false);

    try {
      await saveLike(postId, optimisticLike.liked);
    } catch {
      setLike(previousLike);
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        aria-pressed={like.liked}
        onClick={handleClick}
        disabled={isSaving}
      >
        ♥ Me gusta ({like.count})
      </button>
      {hasError && <p role="alert">No pudimos guardar tu me gusta.</p>}
    </div>
  );
};

export default LikeButton;
