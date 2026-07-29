import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter both an email and a password to continue.");
      return;
    }
    setError("");
    login(email, password);
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl font-semibold text-navy-900 text-center mb-1">
          ProNet
        </h1>
        <p className="text-sm text-navy-400 text-center mb-6">
          Sign in to your professional network
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-navy-100 bg-white p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md border border-navy-100 px-3 py-2 text-sm outline-none focus:border-gold-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md border border-navy-100 px-3 py-2 text-sm outline-none focus:border-gold-400"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-navy-700 py-2 text-sm font-medium text-white hover:bg-navy-600 transition-colors"
          >
            Sign in
          </button>

          <p className="text-xs text-navy-400 text-center pt-1">
            This is a demo login — any email and password will work.
          </p>
        </form>
      </div>
    </div>
  );
}
