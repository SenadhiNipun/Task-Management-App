"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import TaskCard from "@/components/TaskCard";
import SearchBar from "@/components/SearchBar";
import TaskForm from "@/components/TaskForm";

type Task = {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: number;
  due_date?: string;
  created_at: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadAllTasks() {
    setLoading(true);
    const res = await fetch(`${API_URL}/api/tasks`);
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  }

  async function searchTasks(q: string) {
    setLoading(true);

    if (!q.trim()) {
      await loadAllTasks();
      return;
    }

    const res = await fetch(`${API_URL}/api/tasks/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  }

  useEffect(() => {
    loadAllTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="mx-auto grid max-w-3xl gap-4 px-4 py-6">
        <SearchBar onSearch={searchTasks} />

        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <TaskForm onCreated={loadAllTasks} />
        </div>

        <div className="grid gap-3">
          {loading && <p className="text-sm text-gray-600">Loading...</p>}
          {!loading && tasks.length === 0 && (
            <p className="text-sm text-gray-600">No tasks found.</p>
          )}

          {!loading &&
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                status={task.status}
                priority={task.priority}
                due_date={task.due_date}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
