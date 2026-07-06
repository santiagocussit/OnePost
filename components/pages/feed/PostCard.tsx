import { Avatar } from "@/components/common/Avatar";
import type { PostWithProfile } from "@/types/database.types";
import { LikeButton } from "./LikeButton";

interface PostCardProps {
  post: PostWithProfile;
  onLike: (postId: string) => void;
}

const formatter = new Intl.RelativeTimeFormat("es", { numeric: "auto" });

function relativeTime(isoDate: string) {
  const diffMinutes = Math.round((new Date(isoDate).getTime() - Date.now()) / 60000);

  if (Math.abs(diffMinutes) < 60) {
    return formatter.format(diffMinutes, "minute");
  }

  return formatter.format(Math.round(diffMinutes / 60), "hour");
}

export function PostCard({ post, onLike }: PostCardProps) {
  return (
    <article className="rounded-lg border bg-card p-4">
      <div className="flex gap-3">
        <Avatar profile={post.profiles} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="font-semibold text-foreground">{post.profiles.displayName}</p>
            <p className="text-sm text-muted-foreground">@{post.profiles.username}</p>
            <p className="text-sm text-muted-foreground">{relativeTime(post.createdAt)}</p>
          </div>
          <p className="mt-3 text-base leading-7 text-foreground">{post.content}</p>
          <div className="mt-4">
            <LikeButton
              initialCount={post.likeCount}
              initiallyLiked={post.viewerHasLiked}
              onLike={() => onLike(post.id)}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
