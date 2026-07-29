import { User, Post, ConnectionRequest, Notification } from "@/types";

export const currentUser: User = {
  id: "u1",
  name: "Henry Eze",
  headline: "Frontend Developer | React & TypeScript",
  avatarUrl: "https://i.pravatar.cc/150?img=13",
  coverUrl: "https://picsum.photos/seed/pronet-cover/1200/300",
  location: "Lagos, Nigeria",
  connections: 214,
  about:
    "IT student building real-world frontend projects. Currently sharpening my React and TypeScript skills through hands-on builds.",
  experience: [
    {
      id: "e1",
      title: "Frontend Developer (Logbook Attachment)",
      company: "SIWES Placement",
      duration: "2025 — Present",
      description: "Building production-style React interfaces for e-commerce and networking platforms.",
    },
  ],
  education: [
    {
      id: "ed1",
      school: "Federal Polytechnic",
      degree: "HND, Information Technology",
      duration: "2023 — 2026",
    },
  ],
  skills: ["React", "TypeScript", "Tailwind CSS", "Vite", "shadcn/ui"],
};

export const users: User[] = [
  currentUser,
  {
    id: "u2",
    name: "Amaka Obi",
    headline: "Product Designer at Flux Studio",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    coverUrl: "https://picsum.photos/seed/amaka/1200/300",
    location: "Abuja, Nigeria",
    connections: 892,
    about: "Designing interfaces that people actually enjoy using.",
    experience: [],
    education: [],
    skills: ["Figma", "UX Research", "Design Systems"],
  },
  {
    id: "u3",
    name: "Tunde Bakare",
    headline: "Backend Engineer | Node.js, PostgreSQL",
    avatarUrl: "https://i.pravatar.cc/150?img=51",
    coverUrl: "https://picsum.photos/seed/tunde/1200/300",
    location: "Lagos, Nigeria",
    connections: 431,
    about: "I build APIs that don't fall over.",
    experience: [],
    education: [],
    skills: ["Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "u4",
    name: "Grace Adeyemi",
    headline: "Hiring Manager @ Nimbus Tech",
    avatarUrl: "https://i.pravatar.cc/150?img=45",
    coverUrl: "https://picsum.photos/seed/grace/1200/300",
    location: "Remote",
    connections: 1204,
    about: "Always looking for junior devs who ship.",
    experience: [],
    education: [],
    skills: ["Talent Acquisition", "Tech Hiring"],
  },
];

export const posts: Post[] = [
  {
    id: "p1",
    authorId: "u2",
    content:
      "Shipped a full design system for our team this week. Consistency in components saves so much back-and-forth in dev handoff.",
    imageUrl: "https://picsum.photos/seed/post1/800/500",
    createdAt: "2026-07-08T09:30:00Z",
    likes: 58,
    liked: false,
    comments: [
      { id: "c1", authorId: "u3", content: "This is clean work, Amaka.", createdAt: "2026-07-08T10:00:00Z" },
    ],
  },
  {
    id: "p2",
    authorId: "u3",
    content:
      "Hot take: a well-indexed query beats a bigger server every time. Profile before you provision.",
    createdAt: "2026-07-07T14:15:00Z",
    likes: 122,
    liked: true,
    comments: [],
  },
  {
    id: "p3",
    authorId: "u4",
    content:
      "We're opening two junior frontend roles this month. React + a portfolio of real projects goes a long way with us.",
    createdAt: "2026-07-06T08:00:00Z",
    likes: 340,
    liked: false,
    comments: [
      { id: "c2", authorId: "u1", content: "Would love to learn more about the role!", createdAt: "2026-07-06T09:12:00Z" },
    ],
  },
];

export const connectionRequests: ConnectionRequest[] = [
  { id: "r1", userId: "u4", mutualConnections: 6 },
];

export const suggestions: User[] = users.filter((u) => u.id !== "u1");

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "like",
    actorId: "u3",
    message: "liked your comment on Grace Adeyemi's post",
    createdAt: "2026-07-09T08:00:00Z",
    read: false,
  },
  {
    id: "n2",
    type: "connection",
    actorId: "u2",
    message: "accepted your connection request",
    createdAt: "2026-07-08T18:20:00Z",
    read: true,
  },
];
