

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/lib/useAuth";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function HomePage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchProjects = async () => {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id);
      setProjects(data || []);
    };
    fetchProjects();
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="p-4 text-white">
        <h1 className="text-xl font-bold">
          Welcome back, {user?.email}
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="bg-gray-900 p-3 rounded">
            Active Projects: {projects.length}
          </div>
          <div className="bg-gray-900 p-3 rounded">
            Pending: {projects.filter(p => p.status === "pending").length}
          </div>
          <div className="bg-gray-900 p-3 rounded">
            In Progress: {projects.filter(p => p.status === "active").length}
          </div>
          <div className="bg-gray-900 p-3 rounded">
            Completed: {projects.filter(p => p.status === "completed").length}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

