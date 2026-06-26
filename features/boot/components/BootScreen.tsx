"use client";

import { ProgressBar } from "@/components/ui";
import { useBoot } from "../hooks/useBoot";

export default function BootScreen() {
  const { messages, progress } = useBoot();

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#050505] px-6">
      <div className="w-full max-w-5xl rounded-2xl border border-zinc-800 bg-black/80 p-10">

        <h1 className="mb-10 text-5xl font-bold tracking-[10px] text-[#E2CEF6]">
          GENESIS OS
        </h1>

        <div className="space-y-3 font-mono text-lg text-[#E2CEF6]">

          {messages.map((message) => (
            <p key={message.id}>
              &gt; {message.text}
            </p>
          ))}

        </div>

        <ProgressBar value={progress} />

      </div>
    </section>
  );
}