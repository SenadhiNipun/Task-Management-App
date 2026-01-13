import Link from "next/link";

type TaskCardProps = {
  id: string;
  title: string;
  status: string;
  priority: number;
  due_date?: string;
};

function statusClasses(status: string) {
  if (status === "done") return "bg-green-50 text-green-700 ring-green-200";
  if (status === "in-progress") return "bg-blue-50 text-blue-700 ring-blue-200";
  return "bg-amber-50 text-amber-800 ring-amber-200";
}

export default function TaskCard({ id, title, status, priority, due_date }: TaskCardProps) {
  return (
    <Link
      href={`/tasks/${id}`}
      className="block rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${statusClasses(
            status
          )}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-800">Priority:</span> {priority}
        </p>
        <p>
          <span className="font-medium text-gray-800">Due:</span> {due_date ?? "N/A"}
        </p>
      </div>
    </Link>
  );
}
