export interface User {
  id: string
  username: string
  displayName: string
  avatarUrl?: string
  bio?: string
  createdAt: string
}

export interface Post {
  id: string
  userId: string
  content: string
  createdAt: string
}

export interface Like {
  id: string
  postId: string
  userId: string
  createdAt: string
}

export interface Follow {
  followerId: string
  followingId: string
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  type: "like" | "follow"
  fromUserId: string
  postId?: string
  read: boolean
  createdAt: string
}

export interface PostWithProfile extends Post {
  profiles: User
  likeCount: number
  viewerHasLiked: boolean
}

export interface ViewerState {
  profile: User
  lastPostAt: string
  nextPostAt: string
}

export interface AuthState {
  user: User | null
  error: string | null
}
