"use client";

type Status = "todo" | "in-progress" | "done";

export default function TaskForm({
  mode,
  title,
  setTitle,
  description,
  setDescription,
  status,
  setStatus,
  priority,
  setPriority,
  dueDate,
  setDueDate,
  onSubmit,
  loading,
}: {
  mode: "create" | "edit";
  title: string;
  setTitle: (v: string) => void;
  description: string;
  setDescription: (v: string) => void;
  status: Status;
  setStatus: (v: Status) => void;
  priority: number;
  setPriority: (v: number) => void;
  dueDate: string;
  setDueDate: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading?: boolean;
}) {
  const labelStyle = {
    color: "#000",
    fontWeight: 500,
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    marginTop: "6px",
    color: "#000",
    backgroundColor: "#fff",
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "20px",
        background: "white",
        color: "#000",
      }}
    >
      <h2 style={{ marginBottom: "16px", color: "#000" }}>
        {mode === "create" ? "Create task" : "Edit task"}
      </h2>

      <div style={{ marginBottom: "12px" }}>
        <label style={labelStyle}>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Fix login bug"
          style={inputStyle}
          required
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label style={labelStyle}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short details..."
          style={{ ...inputStyle, minHeight: "90px" }}
          required
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label style={labelStyle}>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          style={inputStyle}
        >
          <option value="todo">todo</option>
          <option value="in-progress">in-progress</option>
          <option value="done">done</option>
        </select>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label style={labelStyle}>Priority</label>
        <input
          type="number"
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value))}
          style={inputStyle}
          min={1}
          max={5}
          required
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={labelStyle}>Due date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={inputStyle}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          color: "white",
          background: "#0f172a",
          cursor: "pointer",
          fontWeight: 600,
          opacity: loading ? 0.7 : 1,
        }}
      >
        {mode === "create" ? "Create task" : "Save changes"}
      </button>
    </form>
  );
}
