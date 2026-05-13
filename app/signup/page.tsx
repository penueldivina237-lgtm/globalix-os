"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (!error) router.push("/login");
  };

  return (
    <div className="flex flex-col gap-4 p-6 text-white">
      <h1 className="text-xl font-bold">Create Account</h1>

      <input
        className="p-3 bg-gray-900 rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="p-3 bg-gray-900 rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={signup}
        className="bg-green-600 p-3 rounded font-semibold"
      >
        Sign Up
      </button>

      <p
        className="text-sm text-gray-400 cursor-pointer"
        onClick={() => router.push("/login")}
      >
        Back to login
      </p>
    </div>
  );
}
