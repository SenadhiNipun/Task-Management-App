"use client";

import TaskForm from "@/components/EditTask";



import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Task = {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: number;
  due_date?: string;
  created_at?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function EditTaskClient({ id }: { id: string }) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Task["status"]>("todo");
  const [priority, setPriority] = useState<number>(1);
  const [dueDate, setDueDate] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    async function loadTask() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_URL}/api/tasks/${id}`, { cache: "no-store" });
        if (!res.ok) throw new Error("Task not found");

        const task: Task = await res.json();

        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
        setPriority(task.priority);
        setDueDate(task.due_date ?? "");
      } catch (err: any) {
        setError(err.message || "Error loading task");
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setError("");

      const body = {
        title,
        description,
        status,
        priority,
        due_date: dueDate ? dueDate : null,
      };

      const res = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to update task");
      }

      router.push(`/tasks/${id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Update failed");
    }
  }

  if (loading) return <p style={{ marginTop: "15px" }}>Loading...</p>;
  if (error) return <p style={{ marginTop: "15px", color: "red" }}>{error}</p>;

    return (
    <TaskForm
        mode="edit"
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        dueDate={dueDate}
        setDueDate={setDueDate}
        onSubmit={handleSubmit}
  />
);


}
