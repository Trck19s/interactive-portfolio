"use client";

import { BootSequence } from "@/features/boot";
import { Hub } from "@/features/hub";
import { useSystemStore } from "@/store";

export default function Home() {
  const isBootCompleted = useSystemStore(
    (state) => state.isBootCompleted
  );

  return isBootCompleted ? <Hub /> : <BootSequence />;
}