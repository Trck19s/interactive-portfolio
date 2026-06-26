"use client";

import { TypingText } from "@/components/terminal/TypingText";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <TypingText
        text="Initializing GENESIS OS..."
      />
    </main>
  );
}