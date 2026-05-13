"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (!error) {
      router.push("/home");
    } else {
      setError(error.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-4 p-6 text-white">
      <h1 className="text-xl font-bold">Login</h1>

      <input
        className="p-3 bg-gray-900 rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        disabled={loading}
      />

      <input
        className="p-3 bg-gray-900 rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        disabled={loading}
      />

      <button
        onClick={login}
        className="bg-indigo-600 p-3 rounded font-semibold disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>

      {error && (
        <div className="text-red-400 text-sm">{error}</div>
      )}

      <p
        className="text-sm text-gray-400 cursor-pointer"
        onClick={() => router.push("/signup")}
      >
        Create account
      </p>
    </div>
  );
}
