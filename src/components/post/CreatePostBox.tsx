import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function CreatePostBox() {
  const { profile, addPost } = useApp();
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");

  function handlePost() {
    if (!content.trim()) return;
    addPost(content.trim());
    setContent("");
    setOpen(false);
  }

  return (
    <div className="rounded-lg border border-navy-100 bg-white p-4">
      <div className="flex items-center gap-3">
        <img
          src={profile.avatarUrl}
          alt=""
          className="h-10 w-10 rounded-full object-cover"
        />
        {!open ? (
          <button
            onClick={() => setOpen(true)}
            className="flex-1 rounded-full border border-navy-100 px-4 py-2 text-left text-sm text-navy-400 hover:bg-navy-50 transition-colors"
          >
            Start a post, {profile.name.split(" ")[0]}...
          </button>
        ) : (
          <textarea
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What do you want to talk about?"
            rows={3}
            className="flex-1 resize-none rounded-md border border-navy-100 px-3 py-2 text-sm outline-none focus:border-gold-400"
          />
        )}
      </div>
      {open && (
        <div className="mt-3 flex items-center justify-between border-t border-navy-100 pt-3">
          <button className="flex items-center gap-2 text-sm text-navy-400 hover:text-navy-700">
            <ImageIcon size={18} />
            Photo
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setOpen(false)}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-navy-400 hover:bg-navy-50"
            >
              Cancel
            </button>
            <button
              onClick={handlePost}
              disabled={!content.trim()}
              className="rounded-full bg-navy-700 px-5 py-1.5 text-sm font-medium text-white hover:bg-navy-600 disabled:opacity-40 transition-colors"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
