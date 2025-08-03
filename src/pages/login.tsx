import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost/backend/auth/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-dark px-6 py-20">
      <div className="bg-gaming-card border border-gaming-border rounded-3xl shadow-gaming p-12 max-w-md w-full backdrop-blur-md bg-opacity-80">
        <h1 className="text-5xl font-extrabold text-gaming-blue mb-10 text-center animate-fade-in">
          Welcome Back!
        </h1>

        {error && (
          <div className="bg-destructive text-destructive-foreground px-5 py-3 rounded-lg mb-6 font-semibold text-center animate-fade-in shadow-md">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-7">
          <div>
            <label
              htmlFor="username"
              className="block mb-3 font-semibold text-gaming-text-muted tracking-wide"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
              className="w-full rounded-2xl border border-gaming-border bg-gaming-dark px-5 py-4 text-lg text-gaming-text placeholder-gaming-text-muted focus:outline-none focus:ring-4 focus:ring-gaming-blue transition"
              autoComplete="username"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-3 font-semibold text-gaming-text-muted tracking-wide"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-gaming-border bg-gaming-dark px-5 py-4 text-lg text-gaming-text placeholder-gaming-text-muted focus:outline-none focus:ring-4 focus:ring-gaming-blue transition"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-primary rounded-3xl font-bold text-white text-xl shadow-lg hover:brightness-110 active:scale-95 transition-transform duration-200"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="mt-10 text-center text-gaming-text-muted font-semibold">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-gaming-blue hover:underline hover:brightness-125 transition"
          >
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}
