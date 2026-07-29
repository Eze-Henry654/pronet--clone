import { useState } from "react";
import { Link } from "react-router-dom";
import { ThumbsUp, MessageCircle, Send } from "lucide-react";
import { Post } from "@/types";

import { users } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { cn, timeAgo } from "@/lib/utils";

export default function PostCard({ post }: { post: Post }) {
  const { toggleLike, addComment, profile } = useApp();
  const [showComments, setShowComments] = useState(false);
  const [draft, setDraft] = useState("");

  const author =
    post.authorId === profile.id
      ? profile
      : users.find((u) => u.id === post.authorId);
  if (!author) return null;

  function handleComment() {
    if (!draft.trim()) return;
    addComment(post.id, draft.trim());
    setDraft("");
  }

  return (
    <article className="rounded-lg border border-navy-100 bg-white p-4">
      <div className="flex items-start gap-3">
        <Link to={`/profile/${author.id}`}>
          <img
            src={author.avatarUrl}
            alt={author.name}
            className="h-11 w-11 rounded-full object-cover"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link
            to={`/profile/${author.id}`}
            className="font-semibold text-navy-900 hover:underline"
          >
            {author.name}
          </Link>
          <p className="text-xs text-navy-400 truncate">{author.headline}</p>
          <p className="text-xs text-navy-400">{timeAgo(post.createdAt)}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-navy-900 whitespace-pre-line">
        {post.content}
      </p>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt=""
          className="mt-3 rounded-md w-full object-cover max-h-96"
        />
      )}

      <div className="mt-3 flex items-center justify-between text-xs text-navy-400">
        <span>{post.likes} likes</span>
        <span>{post.comments.length} comments</span>
      </div>

      <div className="mt-2 flex border-t border-navy-100 pt-2">
        <button
          onClick={() => toggleLike(post.id)}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-md py-1.5 text-sm font-medium text-navy-400 hover:bg-navy-50 transition-colors",
            post.liked && "text-gold-600",
          )}
        >
          <ThumbsUp size={16} fill={post.liked ? "currentColor" : "none"} />
          Like
        </button>
        <button
          onClick={() => setShowComments((s) => !s)}
          className="flex flex-1 items-center justify-center gap-2 rounded-md py-1.5 text-sm font-medium text-navy-400 hover:bg-navy-50 transition-colors"
        >
          <MessageCircle size={16} />
          Comment
        </button>
      </div>

      {showComments && (
        <div className="mt-3 space-y-3 border-t border-navy-100 pt-3">
          {post.comments.map((c) => {
            const commenter = users.find((u) => u.id === c.authorId);
            return (
              <div key={c.id} className="flex items-start gap-2">
                <img
                  src={commenter?.avatarUrl}
                  alt={commenter?.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <div className="flex-1 rounded-lg bg-navy-50 px-3 py-1.5">
                  <p className="text-xs font-semibold text-navy-900">
                    {commenter?.name}
                  </p>
                  <p className="text-sm text-navy-700">{c.content}</p>
                </div>
              </div>
            );
          })}
          <div className="flex items-center gap-2">
            <img
              src={profile.avatarUrl}
              alt=""
              className="h-7 w-7 rounded-full object-cover"
            />
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
              placeholder="Add a comment..."
              className="flex-1 rounded-full border border-navy-100 px-3 py-1.5 text-sm outline-none focus:border-gold-400"
            />
            <button
              onClick={handleComment}
              aria-label="Send comment"
              className="text-navy-400 hover:text-gold-600"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
