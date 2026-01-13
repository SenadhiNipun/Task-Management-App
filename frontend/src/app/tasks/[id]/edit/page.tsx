import Header from "@/components/Header";
import Link from "next/link";
import EditTaskClient from "./EditTaskClient";

export default async function EditTaskPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main>
      <Header />

      <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto",  color: "#374151", }}>
        <Link href={`/tasks/${id}`}>← Back</Link>

        <h2 style={{ marginTop: "15px" }}>Edit Task</h2>

        <EditTaskClient id={id} />
      </div>
    </main>
  );
}
