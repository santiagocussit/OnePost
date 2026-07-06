"use client";

import { useOptimistic } from "react";

interface LikeButtonProps {
  initialCount: number;
  initiallyLiked: boolean;
  onLike: () => void;
}

export function LikeButton({ initialCount, initiallyLiked, onLike }: LikeButtonProps) {
  const [optimistic, setOptimistic] = useOptimistic(
    { liked: initiallyLiked, count: initialCount },
    (state) => ({
      liked: !state.liked,
      count: state.count + (state.liked ? -1 : 1),
    }),
  );

  function handleClick() {
    setOptimistic(null);
    onLike();
  }

  return (
    <button
      aria-pressed={optimistic.liked}
      className={`rounded-md border px-3 py-2 text-sm font-semibold transition ${
        optimistic.liked
          ? "bg-foreground text-background border-foreground"
          : "border text-muted-foreground hover:bg-accent"
      }`}
      onClick={handleClick}
      type="button"
    >
      {optimistic.liked ? "Liked" : "Like"} - {optimistic.count}
    </button>
  );
}
