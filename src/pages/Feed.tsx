import LeftSidebar from "@/components/layout/LeftSidebar";
import RightSidebar from "@/components/layout/RightSidebar";
import CreatePostBox from "@/components/post/CreatePostBox";
import PostCard from "@/components/post/PostCard";
import { useApp } from "@/context/AppContext";

export default function Feed() {
  const { posts } = useApp();

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-6 lg:grid-cols-[240px_1fr_280px]">
      <LeftSidebar />
      <main className="space-y-4 min-w-0">
        <CreatePostBox />
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </main>
      <RightSidebar />
    </div>
  );
}
