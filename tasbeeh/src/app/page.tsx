"use client";

import { useState } from "react";

export default function Tasbeeh() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#050816] text-white">
      <h1 className="text-4xl text-cyan-400 font-bold mb-10">
        Tasbeeh Counter
      </h1>

      <div className="text-8xl font-bold text-purple-400 mb-10 transition-all">
        {count}
      </div>

      <button
        onClick={() => setCount(count + 1)}
        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold"
      >
        Tap Count
      </button>

      <button
        onClick={() => setCount(0)}
        className="mt-4 text-red-400"
      >
        Reset
      </button>
    </main>
  );
}