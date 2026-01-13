"use client";

import { useState } from "react";

type TaskCreate = {
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: number;
  due_date?: string;
};

type TaskFormProps = {
  onCreated: () => void;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function TaskForm({ onCreated }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskCreate["status"]>("todo");
  const [priority, setPriority] = useState(1);
  const [dueDate, setDueDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    const newTask: TaskCreate = {
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      due_date: dueDate ? dueDate : undefined,
    };

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) throw new Error("Failed to create task.");

      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority(1);
      setDueDate("");

      onCreated();
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold text-gray-900">Create task</h2>
    
      </div>

      <div className="mt-4 grid gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="e.g. Fix login bug"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Short details..."
            rows={3}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-00"
            >
              <option value="todo">todo</option>
              <option value="in-progress">in-progress</option>
              <option value="done">done</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Priority</label>
            <input
              type="number"
              value={priority}
              onChange={(e) => setPriority(Number(e.target.value))}
              min={0}
              className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Due date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-200"
            />
          </div>
        </div>

        {error && <p className="text-sm text-black-600">{error}</p>}

        <button
          disabled={loading}
          className="rounded-lg cursor-pointer bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {loading ? "Creating..." : "Create task"}
        </button>
      </div>
    </form>
  );
}
