import Link from "next/link";
import Header from "@/components/Header";
import TaskDetailClient from "./TaskDetailClient";

export default async function TaskDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  return (
    <main>
      <Header />

      <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", color: "#374151", }}>
        <Link href="/">← Back</Link>

        {!id ? (
          <p style={{ marginTop: "15px" ,}}>Loading...</p>
        ) : (
          <TaskDetailClient id={id} />
        )}
      </div>
    </main>
  );
}
