import { MapPin, Briefcase } from "lucide-react";

const jobs = [
  {
    id: "j1",
    title: "Junior Frontend Developer",
    company: "Nimbus Tech",
    location: "Remote",
    posted: "2d ago",
  },
  {
    id: "j2",
    title: "React Developer Intern",
    company: "Flux Studio",
    location: "Abuja, Nigeria",
    posted: "5d ago",
  },
  {
    id: "j3",
    title: "UI Engineer",
    company: "Bright Labs",
    location: "Lagos, Nigeria",
    posted: "1w ago",
  },
];

export default function Jobs() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="font-display text-xl font-semibold text-navy-900 mb-4">
        Jobs for you
      </h1>
      <ul className="space-y-3">
        {jobs.map((job) => (
          <li
            key={job.id}
            className="rounded-lg border border-navy-100 bg-white p-4 hover:border-gold-400 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-md bg-navy-50 p-2.5 text-navy-600">
                <Briefcase size={20} />
              </div>
              <div>
                <p className="font-medium text-navy-900">{job.title}</p>
                <p className="text-sm text-navy-700">{job.company}</p>
                <p className="flex items-center gap-1 text-xs text-navy-400 mt-1">
                  <MapPin size={12} /> {job.location} · {job.posted}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
