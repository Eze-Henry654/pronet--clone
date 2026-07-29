import { useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Pencil, X, Check } from "lucide-react";
import { users } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

export default function Profile() {
  const { userId } = useParams();
  const { profile, updateProfile } = useApp();
  const isOwnProfile = !userId || userId === profile?.id;

  const otherUser = !isOwnProfile
    ? users.find((u) => u.id === userId)
    : undefined;
  const user = isOwnProfile ? profile : otherUser;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    name: "",
    headline: "",
    location: "",
    about: "",
  });

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-navy-400">
        Profile not found.
      </div>
    );
  }

  function startEditing() {
    if (!profile) return;
    setDraft({
      name: profile.name,
      headline: profile.headline,
      location: profile.location,
      about: profile.about,
    });
    setEditing(true);
  }

  function saveEditing() {
    updateProfile(draft);
    setEditing(false);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-4">
      <div className="rounded-lg border border-navy-100 bg-white overflow-hidden">
        <div
          className="h-36 bg-navy-700"
          style={{
            backgroundImage: `url(${user.coverUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="px-6 pb-6">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="h-28 w-28 -mt-14 rounded-full border-4 border-white object-cover"
          />

          {editing ? (
            <div className="mt-3 space-y-2">
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Name"
                className="w-full rounded-md border border-navy-100 px-3 py-1.5 text-lg font-semibold outline-none focus:border-gold-400"
              />
              <input
                value={draft.headline}
                onChange={(e) =>
                  setDraft({ ...draft, headline: e.target.value })
                }
                placeholder="Headline"
                className="w-full rounded-md border border-navy-100 px-3 py-1.5 text-sm outline-none focus:border-gold-400"
              />
              <input
                value={draft.location}
                onChange={(e) =>
                  setDraft({ ...draft, location: e.target.value })
                }
                placeholder="Location"
                className="w-full rounded-md border border-navy-100 px-3 py-1.5 text-sm outline-none focus:border-gold-400"
              />
              <div className="flex gap-2 pt-1">
                <button
                  onClick={saveEditing}
                  className="flex items-center gap-1.5 rounded-full bg-navy-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-navy-600 transition-colors"
                >
                  <Check size={14} /> Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1.5 rounded-full border border-navy-100 px-4 py-1.5 text-sm font-medium text-navy-400 hover:bg-navy-50 transition-colors"
                >
                  <X size={14} /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex items-start justify-between">
              <div>
                <h1 className="font-display text-2xl font-semibold text-navy-900">
                  {user.name}
                </h1>
                <p className="text-navy-700 mt-0.5">{user.headline}</p>
                <p className="flex items-center gap-1 text-sm text-navy-400 mt-1">
                  <MapPin size={14} /> {user.location} ·{" "}
                  <span className="text-gold-600 font-medium">
                    {user.connections} connections
                  </span>
                </p>
              </div>
              {isOwnProfile ? (
                <button
                  onClick={startEditing}
                  className="flex items-center gap-1.5 rounded-full border border-navy-400 px-4 py-1.5 text-sm font-medium text-navy-700 hover:border-gold-500 hover:text-gold-600 transition-colors"
                >
                  <Pencil size={14} /> Edit profile
                </button>
              ) : (
                <button className="rounded-full bg-navy-700 px-5 py-1.5 text-sm font-medium text-white hover:bg-navy-600 transition-colors">
                  Connect
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <section className="rounded-lg border border-navy-100 bg-white p-6">
        <h2 className="font-semibold text-navy-900 mb-2">About</h2>
        {editing ? (
          <textarea
            value={draft.about}
            onChange={(e) => setDraft({ ...draft, about: e.target.value })}
            rows={4}
            className="w-full rounded-md border border-navy-100 px-3 py-2 text-sm outline-none focus:border-gold-400"
          />
        ) : (
          <p className="text-sm text-navy-700">{user.about}</p>
        )}
      </section>

      {user.experience.length > 0 && (
        <section className="rounded-lg border border-navy-100 bg-white p-6">
          <h2 className="font-semibold text-navy-900 mb-3">Experience</h2>
          <ul className="space-y-4">
            {user.experience.map((exp) => (
              <li key={exp.id}>
                <p className="font-medium text-navy-900">{exp.title}</p>
                <p className="text-sm text-navy-700">{exp.company}</p>
                <p className="text-xs text-navy-400">{exp.duration}</p>
                <p className="text-sm text-navy-700 mt-1">{exp.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {user.education.length > 0 && (
        <section className="rounded-lg border border-navy-100 bg-white p-6">
          <h2 className="font-semibold text-navy-900 mb-3">Education</h2>
          <ul className="space-y-3">
            {user.education.map((ed) => (
              <li key={ed.id}>
                <p className="font-medium text-navy-900">{ed.school}</p>
                <p className="text-sm text-navy-700">{ed.degree}</p>
                <p className="text-xs text-navy-400">{ed.duration}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {user.skills.length > 0 && (
        <section className="rounded-lg border border-navy-100 bg-white p-6">
          <h2 className="font-semibold text-navy-900 mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-navy-50 px-3 py-1 text-sm text-navy-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
