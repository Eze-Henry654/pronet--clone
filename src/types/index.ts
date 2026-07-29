export interface User {
  id: string;
  name: string;
  headline: string;
  avatarUrl: string;
  coverUrl: string;
  location: string;
  connections: number;
  about: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  duration: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface ConnectionRequest {
  id: string;
  userId: string;
  mutualConnections: number;
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "connection" | "job";
  actorId: string;
  message: string;
  createdAt: string;
  read: boolean;
}
