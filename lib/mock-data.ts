import type { User, PostWithProfile, ViewerState } from "@/types/database.types";

const now = Date.now();

export const viewerState: ViewerState = {
  profile: {
    id: "viewer-1",
    username: "santi",
    displayName: "Santi Cussit",
    bio: "Building quieter social software.",
    createdAt: new Date(now - 7 * 86400000).toISOString(),
  },
  lastPostAt: new Date(now - 7 * 60 * 60 * 1000).toISOString(),
  nextPostAt: new Date(now + 17 * 60 * 60 * 1000).toISOString(),
};

export const feedPosts: PostWithProfile[] = [
  {
    id: "post-1",
    userId: "profile-1",
    content:
      "Estoy probando la idea de escribir menos, pero pensar mejor antes de publicar.",
    createdAt: new Date(now - 24 * 60 * 1000).toISOString(),
    likeCount: 42,
    viewerHasLiked: true,
    profiles: {
      id: "profile-1",
      username: "ana",
      displayName: "Ana Robles",
      bio: "Product designer",
      createdAt: new Date(now - 90 * 86400000).toISOString(),
    },
  },
  {
    id: "post-2",
    userId: "profile-2",
    content:
      "Un limite diario cambia el peso de cada mensaje. Me gusta que el feed respire.",
    createdAt: new Date(now - 76 * 60 * 1000).toISOString(),
    likeCount: 18,
    viewerHasLiked: false,
    profiles: {
      id: "profile-2",
      username: "mateo",
      displayName: "Mateo Silva",
      bio: "Frontend engineer",
      createdAt: new Date(now - 60 * 86400000).toISOString(),
    },
  },
  {
    id: "post-3",
    userId: "profile-3",
    content:
      "Hoy elijo guardar varias ideas y publicar solo la que todavia importe manana.",
    createdAt: new Date(now - 3 * 60 * 60 * 1000).toISOString(),
    likeCount: 9,
    viewerHasLiked: false,
    profiles: {
      id: "profile-3",
      username: "luna",
      displayName: "Luna Perez",
      bio: "Writer",
      createdAt: new Date(now - 30 * 86400000).toISOString(),
    },
  },
];
