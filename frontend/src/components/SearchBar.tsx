"use client";

import { useState } from "react";

type SearchBarProps = {
  onSearch: (q: string) => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search by title or status..."
        className="w-full rounded-lg border px-3 py-2 text-sm text-black outline-none focus:ring-2 focus:ring-gray-200"
      />

      <div className="flex gap-2">
        <button
          onClick={() => onSearch(text)}
          className="cursor-pointer rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800 "
        >
          Search
        </button>

        <button
          onClick={() => {
            setText("");
            onSearch("");
          }}
          className="rounded-lg border px-3 py-2 text-sm  font-medium text-black hover:bg-gray-50 cursor-pointer"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
