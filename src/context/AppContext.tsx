import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Post, ConnectionRequest, User } from "@/types";
import {
  posts as initialPosts,
  connectionRequests as initialRequests,
  currentUser as initialUser,
} from "@/data/mockData";

interface AppContextType {
  posts: Post[];
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  addPost: (content: string, imageUrl?: string) => void;
  connectionRequests: ConnectionRequest[];
  acceptRequest: (id: string) => void;
  ignoreRequest: (id: string) => void;
  profile: User;
  updateProfile: (updates: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const POSTS_KEY = "pronet-posts";
const REQUESTS_KEY = "pronet-connection-requests";
const PROFILE_KEY = "pronet-profile";

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(() =>
    loadFromStorage(POSTS_KEY, initialPosts),
  );
  const [connectionRequests, setConnectionRequests] = useState<
    ConnectionRequest[]
  >(() => loadFromStorage(REQUESTS_KEY, initialRequests));
  const [profile, setProfile] = useState<User>(() =>
    loadFromStorage(PROFILE_KEY, initialUser),
  );

  useEffect(() => {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(connectionRequests));
  }, [connectionRequests]);

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  }

  function addComment(postId: string, content: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: crypto.randomUUID(),
                  authorId: "u1",
                  content,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p,
      ),
    );
  }

  function addPost(content: string, imageUrl?: string) {
    setPosts((prev) => [
      {
        id: crypto.randomUUID(),
        authorId: "u1",
        content,
        imageUrl,
        createdAt: new Date().toISOString(),
        likes: 0,
        liked: false,
        comments: [],
      },
      ...prev,
    ]);
  }

  function acceptRequest(id: string) {
    setConnectionRequests((prev) => prev.filter((r) => r.id !== id));
  }

  function ignoreRequest(id: string) {
    setConnectionRequests((prev) => prev.filter((r) => r.id !== id));
  }

  function updateProfile(updates: Partial<User>) {
    setProfile((prev) => ({ ...prev, ...updates }));
  }

  return (
    <AppContext.Provider
      value={{
        posts,
        toggleLike,
        addComment,
        addPost,
        connectionRequests,
        acceptRequest,
        ignoreRequest,
        profile,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
