"use client";

import { useMemo, useState } from "react";
import { PostComposer } from "@/components/pages/feed/PostComposer";
import type { PostWithProfile, ViewerState } from "@/types/database.types";
import { Feed } from "./Feed";

interface FeedExperienceProps {
  initialPosts: PostWithProfile[];
  viewer: ViewerState;
}

const storageKey = "onepost:last-post-at";
const dayInMs = 24 * 60 * 60 * 1000;

function getNextPostAt(lastPostAt: string) {
  return new Date(new Date(lastPostAt).getTime() + dayInMs).toISOString();
}

export function FeedExperience({ initialPosts, viewer }: FeedExperienceProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [lastPostAt, setLastPostAt] = useState(() => {
    if (typeof window === "undefined") {
      return viewer.lastPostAt;
    }

    return window.localStorage.getItem(storageKey) ?? viewer.lastPostAt;
  });
  const [filter, setFilter] = useState<"global" | "following">("global");
  const followingIds = useMemo(() => new Set(["profile-1", "profile-3"]), []);

  function handlePublish(content: string) {
    const createdAt = new Date().toISOString();
    const newPost: PostWithProfile = {
      id: `post-${crypto.randomUUID()}`,
      userId: viewer.profile.id,
      content,
      createdAt,
      likeCount: 0,
      viewerHasLiked: false,
      profiles: viewer.profile,
    };

    setPosts((current) => [newPost, ...current]);
    setLastPostAt(createdAt);
    window.localStorage.setItem(storageKey, createdAt);
  }

  const visiblePosts =
    filter === "global"
      ? posts
      : posts.filter((post) => followingIds.has(post.profiles.id));

  const composerViewer: ViewerState = {
    ...viewer,
    lastPostAt,
    nextPostAt: getNextPostAt(lastPostAt),
  };

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <PostComposer onPublish={handlePublish} viewer={composerViewer} />
      </aside>
      <Feed
        filter={filter}
        onFilterChange={setFilter}
        posts={visiblePosts}
        totalPosts={posts.length}
        onLike={() => {}}
      />
    </section>
  );
}
