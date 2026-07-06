"use client"

import { useCallback, useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getSession, getUserProfile, getUserPosts, getFollowers, getFollowing, isFollowing, followUser, unfollowUser, toggleLike } from "@/lib/data"
import { Avatar } from "@/components/common/Avatar"
import { PostCard } from "@/components/pages/feed/PostCard"
import { Button } from "@/components/ui/button"
import type { User, PostWithProfile } from "@/types/database.types"

export default function ProfilePage() {
  const params = useParams()
  const router = useRouter()
  const username = params.username as string

  const [viewer, setViewer] = useState<User | null>(null)
  const [profile, setProfile] = useState<User | null>(null)
  const [posts, setPosts] = useState<PostWithProfile[]>([])
  const [followers, setFollowers] = useState<User[]>([])
  const [following, setFollowing] = useState<User[]>([])
  const [error, setError] = useState("")
  const [followingStatus, setFollowingStatus] = useState(false)

  useEffect(() => {
    const session = getSession()
    if (!session) {
      router.push("/login")
      return
    }
    setViewer(session)

    const result = getUserProfile(username)
    if (result.error) {
      setError(result.error)
      return
    }

    const user = result.user!
    setProfile(user)
    setPosts(getUserPosts(username))
    setFollowers(getFollowers(username))
    setFollowing(getFollowing(username))
    setFollowingStatus(isFollowing(session.id, user.id))
  }, [username, router])

  const handleFollowToggle = useCallback(() => {
    if (!viewer || !profile) return
    if (followingStatus) {
      unfollowUser(viewer.id, profile.id)
      setFollowingStatus(false)
      setFollowers((prev) => prev.filter((u) => u.id !== viewer.id))
    } else {
      followUser(viewer.id, profile.id)
      setFollowingStatus(true)
      setFollowers((prev) => [...prev, viewer])
    }
  }, [viewer, profile, followingStatus])

  const handleLike = useCallback(
    (postId: string) => {
      if (!viewer) return
      toggleLike(viewer.id, postId)
      setPosts(getUserPosts(username))
    },
    [viewer, username],
  )

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">{error}</p>
      </div>
    )
  }

  if (!profile) return null

  const isOwn = viewer?.id === profile.id

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 sm:flex-row sm:items-start sm:gap-6">
        <Avatar profile={profile} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{profile.displayName}</h1>
              <p className="text-sm text-muted-foreground">@{profile.username}</p>
            </div>
            {!isOwn && viewer && (
              <Button
                variant={followingStatus ? "outline" : "default"}
                size="sm"
                onClick={handleFollowToggle}
              >
                {followingStatus ? "Dejar de seguir" : "Seguir"}
              </Button>
            )}
          </div>
          {profile.bio && <p className="mt-3 text-sm text-muted-foreground">{profile.bio}</p>}
          <div className="mt-4 flex gap-6 text-sm">
            <p>
              <span className="font-semibold text-foreground">{posts.length}</span>{" "}
              <span className="text-muted-foreground">publicaciones</span>
            </p>
            <p>
              <span className="font-semibold text-foreground">{followers.length}</span>{" "}
              <span className="text-muted-foreground">seguidores</span>
            </p>
            <p>
              <span className="font-semibold text-foreground">{following.length}</span>{" "}
              <span className="text-muted-foreground">siguiendo</span>
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard key={post.id} post={post} onLike={handleLike} />
          ))
        ) : (
          <p className="rounded-md border bg-card p-6 text-center text-muted-foreground">
            Sin publicaciones aún.
          </p>
        )}
      </section>
    </div>
  )
}
