"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getFeed, createPost, toggleLike, getSession, canUserPost, getUserLastPostTime } from "@/lib/data"
import { PostComposer } from "@/components/pages/feed/PostComposer"
import { Feed } from "@/components/pages/feed/Feed"
import type { PostWithProfile, ViewerState, User } from "@/types/database.types"

export default function FeedPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<PostWithProfile[]>([])
  const [filter, setFilter] = useState<"global" | "following">("global")
  const [lastPostAt, setLastPostAt] = useState<string | null>(null)

  useEffect(() => {
    const session = getSession()
    if (!session) {
      router.push("/login")
      return
    }
    setUser(session)
    setLastPostAt(getUserLastPostTime(session.id))
    setPosts(getFeed(session.id, "global"))
  }, [router])

  const handlePublish = useCallback(
    (content: string) => {
      if (!user) return
      const result = createPost(user.id, content)
      if (result.error) return
      setLastPostAt(result.post!.createdAt)
      setPosts(getFeed(user.id, filter))
    },
    [user, filter],
  )

  const handleFilterChange = useCallback(
    (newFilter: "global" | "following") => {
      setFilter(newFilter)
      if (user) setPosts(getFeed(user.id, newFilter))
    },
    [user],
  )

  const handleLike = useCallback(
    (postId: string) => {
      if (!user) return
      toggleLike(user.id, postId)
      setPosts(getFeed(user.id, filter))
    },
    [user, filter],
  )

  if (!user) return null

  const canPost = canUserPost(user.id)
  const now = Date.now()
  const lastPost = lastPostAt ? new Date(lastPostAt).getTime() : 0
  const nextPostAt = new Date(lastPost + 86400000).toISOString()

  const viewer: ViewerState = {
    profile: user,
    lastPostAt: lastPostAt ?? "",
    nextPostAt: canPost ? new Date(now).toISOString() : nextPostAt,
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <PostComposer onPublish={handlePublish} viewer={viewer} />
      </aside>
      <Feed
        posts={posts}
        filter={filter}
        onFilterChange={handleFilterChange}
        totalPosts={getFeed(user.id, "global").length}
        onLike={handleLike}
      />
    </section>
  )
}
