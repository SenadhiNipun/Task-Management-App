import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold text-gray-900">
          Task Manager
        </Link>

        <span className="text-sm text-gray-500">Internal Tasks</span>
      </div>
    </header>
  );
}
