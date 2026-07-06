import type { User, Post, Like, Follow, Notification, PostWithProfile } from "@/types/database.types"

const STORAGE_KEY = "onepost:data"

interface Store {
  users: User[]
  posts: Post[]
  likes: Like[]
  follows: Follow[]
  notifications: Notification[]
}

function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function loadStore(): Store {
  if (typeof window === "undefined") {
    return { users: [], posts: [], likes: [], follows: [], notifications: [] }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return seedData()
}

function saveStore(store: Store) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

function seedData(): Store {
  const users: User[] = [
    { id: "user-1", username: "ana", displayName: "Ana Robles", bio: "Product designer", createdAt: new Date(Date.now() - 90 * 86400000).toISOString() },
    { id: "user-2", username: "mateo", displayName: "Mateo Silva", bio: "Frontend engineer", createdAt: new Date(Date.now() - 60 * 86400000).toISOString() },
    { id: "user-3", username: "luna", displayName: "Luna Perez", bio: "Writer", createdAt: new Date(Date.now() - 30 * 86400000).toISOString() },
    { id: "user-4", username: "santi", displayName: "Santi Cussit", bio: "Building quieter social software.", createdAt: new Date(Date.now() - 7 * 86400000).toISOString() },
  ]

  const now = Date.now()
  const posts: Post[] = [
    { id: "post-1", userId: "user-1", content: "Estoy probando la idea de escribir menos, pero pensar mejor antes de publicar.", createdAt: new Date(now - 24 * 60000).toISOString() },
    { id: "post-2", userId: "user-2", content: "Un limite diario cambia el peso de cada mensaje. Me gusta que el feed respire.", createdAt: new Date(now - 76 * 60000).toISOString() },
    { id: "post-3", userId: "user-3", content: "Hoy elijo guardar varias ideas y publicar solo la que todavia importe manana.", createdAt: new Date(now - 3 * 3600000).toISOString() },
    { id: "post-4", userId: "user-4", content: "Primer post en OnePost. 24hs para pensar que escribir. Me gusta el desafio.", createdAt: new Date(now - 7 * 3600000).toISOString() },
  ]

  const likes: Like[] = [
    { id: "like-1", postId: "post-1", userId: "user-2", createdAt: new Date().toISOString() },
    { id: "like-2", postId: "post-1", userId: "user-3", createdAt: new Date().toISOString() },
    { id: "like-3", postId: "post-1", userId: "user-4", createdAt: new Date().toISOString() },
    { id: "like-4", postId: "post-2", userId: "user-1", createdAt: new Date().toISOString() },
    { id: "like-5", postId: "post-2", userId: "user-3", createdAt: new Date().toISOString() },
    { id: "like-6", postId: "post-3", userId: "user-1", createdAt: new Date().toISOString() },
  ]

  const follows: Follow[] = [
    { followerId: "user-4", followingId: "user-1", createdAt: new Date().toISOString() },
    { followerId: "user-4", followingId: "user-3", createdAt: new Date().toISOString() },
    { followerId: "user-1", followingId: "user-2", createdAt: new Date().toISOString() },
    { followerId: "user-2", followingId: "user-3", createdAt: new Date().toISOString() },
  ]

  return { users, posts, likes, follows, notifications: [] }
}

function getUserById(users: User[], id: string): User | undefined {
  return users.find((u) => u.id === id)
}

function getUserByUsername(users: User[], username: string): User | undefined {
  return users.find((u) => u.username === username)
}

// --- Public API ---

export function getSession(): User | null {
  if (typeof window === "undefined") return null
  const id = localStorage.getItem("onepost:session")
  if (!id) return null
  const store = loadStore()
  return getUserById(store.users, id) ?? null
}

export function saveSession(userId: string) {
  localStorage.setItem("onepost:session", userId)
}

export function clearSession() {
  localStorage.removeItem("onepost:session")
}

export function signUp(username: string, displayName: string, bio?: string): { user?: User; error?: string } {
  const store = loadStore()

  if (getUserByUsername(store.users, username)) {
    return { error: "Ese nombre de usuario ya está en uso." }
  }
  if (store.users.some((u) => u.displayName === displayName)) {
    return { error: "Ese nombre ya está en uso." }
  }

  const user: User = {
    id: generateId(),
    username,
    displayName,
    bio: bio ?? "",
    createdAt: new Date().toISOString(),
  }

  store.users.push(user)
  saveStore(store)
  saveSession(user.id)

  return { user }
}

export function signIn(username: string): { user?: User; error?: string } {
  const store = loadStore()
  const user = getUserByUsername(store.users, username)
  if (!user) return { error: "Usuario no encontrado." }
  saveSession(user.id)
  return { user }
}

export function signOut() {
  clearSession()
}

export function getFeed(userId?: string, filter: "global" | "following" = "global"): PostWithProfile[] {
  const store = loadStore()

  let filtered = store.posts

  if (filter === "following" && userId) {
    const followingIds = store.follows
      .filter((f) => f.followerId === userId)
      .map((f) => f.followingId)
    followingIds.push(userId)
    filtered = filtered.filter((p) => followingIds.includes(p.userId))
  }

  return filtered
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((post) => {
      const profile = getUserById(store.users, post.userId)
      const likeCount = store.likes.filter((l) => l.postId === post.id).length
      const viewerHasLiked = userId ? store.likes.some((l) => l.postId === post.id && l.userId === userId) : false

      return {
        ...post,
        profiles: profile ?? { id: post.userId, username: "unknown", displayName: "Unknown", createdAt: "" },
        likeCount,
        viewerHasLiked,
      }
    })
}

export function createPost(userId: string, content: string): { post?: Post; error?: string } {
  const store = loadStore()

  const since = new Date(Date.now() - 86400000).toISOString()
  const recent = store.posts.filter((p) => p.userId === userId && p.createdAt >= since)

  if (recent.length > 0) {
    return { error: "Ya publicaste dentro de las últimas 24 horas." }
  }

  const post: Post = {
    id: generateId(),
    userId,
    content,
    createdAt: new Date().toISOString(),
  }

  store.posts.push(post)
  saveStore(store)
  return { post }
}

export function canUserPost(userId: string): boolean {
  const store = loadStore()
  const since = new Date(Date.now() - 86400000).toISOString()
  return !store.posts.some((p) => p.userId === userId && p.createdAt >= since)
}

export function getUserLastPostTime(userId: string): string | null {
  const store = loadStore()
  const userPosts = store.posts
    .filter((p) => p.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return userPosts.length > 0 ? userPosts[0].createdAt : null
}

export function toggleLike(userId: string, postId: string): { liked: boolean } {
  const store = loadStore()
  const existing = store.likes.find((l) => l.postId === postId && l.userId === userId)

  if (existing) {
    store.likes = store.likes.filter((l) => l.id !== existing.id)
    saveStore(store)
    return { liked: false }
  }

  const like: Like = {
    id: generateId(),
    postId,
    userId,
    createdAt: new Date().toISOString(),
  }

  store.likes.push(like)

  const post = store.posts.find((p) => p.id === postId)
  if (post && post.userId !== userId) {
    store.notifications.push({
      id: generateId(),
      userId: post.userId,
      type: "like",
      fromUserId: userId,
      postId,
      read: false,
      createdAt: new Date().toISOString(),
    })
  }

  saveStore(store)
  return { liked: true }
}

export function followUser(followerId: string, followingId: string): void {
  const store = loadStore()
  if (store.follows.some((f) => f.followerId === followerId && f.followingId === followingId)) return

  store.follows.push({ followerId, followingId, createdAt: new Date().toISOString() })

  store.notifications.push({
    id: generateId(),
    userId: followingId,
    type: "follow",
    fromUserId: followerId,
    read: false,
    createdAt: new Date().toISOString(),
  })

  saveStore(store)
}

export function unfollowUser(followerId: string, followingId: string): void {
  const store = loadStore()
  store.follows = store.follows.filter(
    (f) => !(f.followerId === followerId && f.followingId === followingId),
  )
  saveStore(store)
}

export function isFollowing(followerId: string, followingId: string): boolean {
  const store = loadStore()
  return store.follows.some((f) => f.followerId === followerId && f.followingId === followingId)
}

export function getUserProfile(username: string): { user?: User; error?: string } {
  const store = loadStore()
  const user = getUserByUsername(store.users, username)
  if (!user) return { error: "Usuario no encontrado." }
  return { user }
}

export function getUserPosts(username: string): PostWithProfile[] {
  const store = loadStore()
  const user = getUserByUsername(store.users, username)
  if (!user) return []

  return store.posts
    .filter((p) => p.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((post) => ({
      ...post,
      profiles: user,
      likeCount: store.likes.filter((l) => l.postId === post.id).length,
      viewerHasLiked: false,
    }))
}

export function getFollowers(username: string): User[] {
  const store = loadStore()
  const user = getUserByUsername(store.users, username)
  if (!user) return []
  return store.follows
    .filter((f) => f.followingId === user.id)
    .map((f) => getUserById(store.users, f.followerId))
    .filter((u): u is User => !!u)
}

export function getFollowing(username: string): User[] {
  const store = loadStore()
  const user = getUserByUsername(store.users, username)
  if (!user) return []
  return store.follows
    .filter((f) => f.followerId === user.id)
    .map((f) => getUserById(store.users, f.followingId))
    .filter((u): u is User => !!u)
}

export function getNotifications(userId: string): Notification[] {
  const store = loadStore()
  return store.notifications
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function markNotificationsRead(userId: string) {
  const store = loadStore()
  store.notifications.forEach((n) => {
    if (n.userId === userId) n.read = true
  })
  saveStore(store)
}

export function updateProfile(userId: string, data: { displayName?: string; bio?: string }): User | undefined {
  const store = loadStore()
  const user = store.users.find((u) => u.id === userId)
  if (!user) return undefined

  if (data.displayName) user.displayName = data.displayName
  if (data.bio !== undefined) user.bio = data.bio
  saveStore(store)
  return { ...user }
}
