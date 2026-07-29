## 🎬 Project Walkthrough

[![Watch Demo Video] (<img width="1256" height="698" alt="Image" src="https://github.com/user-attachments/assets/22513f77-8096-4650-a975-193ffae3fa08" />)] [https://drive.google.com/file/d/1-JWGFqjB9Ty8AyS246hkRDyPydC3ZNHI/view?usp=drive_link]



# ProNet — Professional Networking Clone

A frontend-only clone of a professional networking platform (LinkedIn-style), built with React, TypeScript, Vite, Tailwind CSS, and React Router. Original branding — "ProNet" — to keep it a clean learning project separate from any real product's trademark.

## Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS (custom navy/gold palette, not LinkedIn's blue)
- React Router DOM
- Global state via React Context (`AppContext`) — same pattern as the ChopFast cart
- lucide-react icons

## Getting started
```bash
npm install
npm run dev
```

## Project structure
```
src/
  components/
    layout/     Navbar, LeftSidebar, RightSidebar
    post/       PostCard, CreatePostBox
  pages/        Feed, Profile, Network, Messages, Notifications, Jobs
  context/      AppContext — posts, likes, comments, connection requests
  data/         mockData.ts — hardcoded users, posts, notifications
  types/        shared TypeScript interfaces
  lib/          utils (cn, timeAgo)
```

## What's implemented
- Feed with create-post box, like/comment interactions
- Profile page (own + others via `/profile/:userId`)
- Network page: accept/ignore connection requests, suggestions
- Messages: static conversation list + thread view
- Notifications feed
- Jobs listing (static)

## What's intentionally left out (frontend-only scope)
- Real authentication — there's a single hardcoded "current user"
- A backend — all data lives in `src/data/mockData.ts`
- Real-time messaging/notifications

## Suggested next steps
1. Wire up `json-server` against `mockData.ts` the way you set up for ChopFast, and fetch it instead of importing directly.
2. Add a mock login screen that swaps `currentUser`.
3. Add pagination/infinite scroll to the feed.
4. Deploy to Netlify.
