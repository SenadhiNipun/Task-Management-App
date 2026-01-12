"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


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

export default function TaskDetailClient({ id }: { id: string }) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!id) return; // ✅ don't fetch if id is missing

    async function loadTask() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_URL}/api/tasks/${id}`);

        if (!res.ok) {
          throw new Error("Task not found");
        }

        const data = await res.json();
        setTask(data);
      } catch (err: any) {
        setError(err.message || "Error loading task");
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]); // ✅ VERY IMPORTANT: id dependency







  

async function handleDelete() {
  if (!task) return;

  const ok = window.confirm("Are you sure you want to delete this task?");
  if (!ok) return;

  try {
    const res = await fetch(`${API_URL}/api/tasks/${task.id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Failed to delete task");
    }

    // After delete, go back to home page
    router.push("/");
    router.refresh(); // refresh home list (useful in Next.js)
  } catch (err: any) {
    alert(err.message || "Delete failed");
  }
}









  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!task) return <p>Task not found</p>;

  

  return (
  <div
    style={{
      maxWidth: "700px",
      margin: "0 auto",
      padding: "20px",
      color: "#000",
    }}
  >
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "20px",
        background: "#fff",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: "12px", color: "#000" }}>
        {task.title}
      </h2>

      <div style={{ display: "grid", gap: "10px" }}>
        <p style={{ margin: 0 }}>
          <b>Description:</b> {task.description}
        </p>
        <p style={{ margin: 0 }}>
          <b>Status:</b> {task.status}
        </p>
        <p style={{ margin: 0 }}>
          <b>Priority:</b> {task.priority}
        </p>
        <p style={{ margin: 0 }}>
          <b>Due date:</b> {task.due_date ?? "N/A"}
        </p>
        <p style={{ margin: 0 }}>
          <b>Created at:</b> {task.created_at}
        </p>
        <p style={{ margin: 0 }}>
          <b>ID:</b> {task.id}
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
        <Link
          href={`/tasks/${task.id}/edit`}
          style={{
            padding: "10px 14px",
            border: "1px solid #333",
            borderRadius: "10px",
            textDecoration: "none",
            color: "#000",
            background: "#fff",
            fontWeight: 600,
            display: "inline-block",
          }}
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          style={{
            padding: "10px 14px",
            border: "1px solid #c00",
            borderRadius: "10px",
            background: "#fff",
            cursor: "pointer",
            fontWeight: 600,
            color: "#c00",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

}
