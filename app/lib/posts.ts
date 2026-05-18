import "server-only";

import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

import { getDb } from "./firebase";

export type Audience = "Students" | "Alumni" | "All";

export type PostRole = "Student" | "Alumni" | "Faculty";

export type Post = {
  id: string;
  author: {
    name: string;
    handle: string;
    role: PostRole;
    gradYear: number;
    initials: string;
  };
  audience: Audience;
  postedAt: string;
  title: string;
  body: string;
  tags: string[];
  image?: {
    label: string;
    accent: string;
  };
  reactions: number;
  comments: number;
  shares: number;
};

export type NewStudentPostInput = {
  name: string;
  gradYear: number;
  audience: Audience;
  title: string;
  body: string;
  tags: string[];
};

const POSTS_COLLECTION = "posts";

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "BT";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function handleFromName(name: string): string {
  const parts = name.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "engineer";
  }
  if (parts.length === 1) {
    return parts[0];
  }
  return `${parts[0]}.${parts[parts.length - 1][0]}`;
}

export function normalizeTags(rawTags: string): string[] {
  return rawTags
    .split(/[,\s]+/)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`))
    .map((tag) => tag.toLowerCase())
    .slice(0, 6);
}

function formatRelativeTime(date: Date): string {
  const now = Date.now();
  const diffMs = now - date.getTime();
  const diffMinutes = Math.round(diffMs / 60_000);

  if (diffMinutes < 1) return "just now";
  if (diffMinutes < 60) return `${diffMinutes} min ago`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hr ago`;

  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

type FirestorePostDoc = {
  author?: {
    name?: string;
    handle?: string;
    role?: PostRole;
    gradYear?: number;
    initials?: string;
  };
  audience?: Audience;
  title?: string;
  body?: string;
  tags?: string[];
  createdAt?: Timestamp | null;
  reactions?: number;
  comments?: number;
  shares?: number;
};

export async function listPosts(): Promise<Post[]> {
  const db = getDb();
  const q = query(
    collection(db, POSTS_COLLECTION),
    orderBy("createdAt", "desc"),
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data() as FirestorePostDoc;
    const createdAt = data.createdAt?.toDate?.() ?? new Date();
    return {
      id: doc.id,
      author: {
        name: data.author?.name ?? "Unknown Engineer",
        handle: data.author?.handle ?? "engineer",
        role: data.author?.role ?? "Student",
        gradYear: data.author?.gradYear ?? new Date().getFullYear(),
        initials: data.author?.initials ?? "BT",
      },
      audience: data.audience ?? "Students",
      postedAt: formatRelativeTime(createdAt),
      title: data.title ?? "",
      body: data.body ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      reactions: data.reactions ?? 0,
      comments: data.comments ?? 0,
      shares: data.shares ?? 0,
    } satisfies Post;
  });
}

export async function createStudentPost(
  input: NewStudentPostInput,
): Promise<string> {
  const db = getDb();
  const name = input.name.trim();
  const docRef = await addDoc(collection(db, POSTS_COLLECTION), {
    author: {
      name,
      handle: handleFromName(name),
      role: "Student" as PostRole,
      gradYear: input.gradYear,
      initials: initialsFromName(name),
    },
    audience: input.audience,
    title: input.title.trim(),
    body: input.body.trim(),
    tags: input.tags,
    createdAt: serverTimestamp(),
    reactions: 0,
    comments: 0,
    shares: 0,
  });

  return docRef.id;
}
