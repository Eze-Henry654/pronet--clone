/// <reference types="vite/client" />
import { User, Post, ConnectionRequest, Notification } from "@/types";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText} (${path})`);
  }
  return res.json();
}

// Users
export function getUsers() {
  return request<User[]>("/users");
}

export function getCurrentUser() {
  // TODO: replace with authenticated user's ID once real auth is wired in.
  // Hardcoded to "u1" for now since there's no login/session system yet.
  return request<User>("/users/u1");
}

export function updateUser(id: string, updates: Partial<User>) {
  return request<User>(`/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

// Posts
export function getPosts() {
  return request<Post[]>("/posts");
}

export function createPost(post: Post) {
  return request<Post>("/posts", {
    method: "POST",
    body: JSON.stringify(post),
  });
}

export function updatePost(id: string, updates: Partial<Post>) {
  return request<Post>(`/posts/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

// Connection requests
export function getConnectionRequests() {
  return request<ConnectionRequest[]>("/connectionRequests");
}

export function deleteConnectionRequest(id: string) {
  return request<void>(`/connectionRequests/${id}`, {
    method: "DELETE",
  });
}

// Notifications
export function getNotifications() {
  return request<Notification[]>("/notifications");
}
