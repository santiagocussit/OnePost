import type { PostWithProfile } from "@/types/database.types";
import { PostCard } from "./PostCard";

interface FeedProps {
  filter: "global" | "following";
  onFilterChange: (filter: "global" | "following") => void;
  posts: PostWithProfile[];
  totalPosts: number;
  onLike: (postId: string) => void;
}

export function Feed({ filter, onFilterChange, posts, totalPosts, onLike }: FeedProps) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Feed de hoy</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Mensajes cronologicos de personas que eligieron publicar una sola vez.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-pressed={filter === "global"}
            className={`rounded-md border px-3 py-2 text-sm font-semibold transition ${
              filter === "global"
                ? "bg-foreground text-background border-foreground"
                : "border text-muted-foreground hover:bg-accent"
            }`}
            onClick={() => onFilterChange("global")}
            type="button"
          >
            Global
          </button>
          <button
            aria-pressed={filter === "following"}
            className={`rounded-md border px-3 py-2 text-sm font-semibold transition ${
              filter === "following"
                ? "bg-foreground text-background border-foreground"
                : "border text-muted-foreground hover:bg-accent"
            }`}
            onClick={() => onFilterChange("following")}
            type="button"
          >
            Seguidos
          </button>
          <p className="rounded-md border px-3 py-2 text-sm text-muted-foreground">
            {posts.length}/{totalPosts}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} onLike={onLike} />)
        ) : (
          <p className="rounded-md border bg-card p-6 text-center text-muted-foreground">
            Todavia no hay publicaciones para este filtro.
          </p>
        )}
      </div>
    </section>
  );
}
