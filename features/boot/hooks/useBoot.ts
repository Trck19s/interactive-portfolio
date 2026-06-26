"use client";

import { useEffect, useState } from "react";
import { bootMessages } from "../data/bootMessages";
import { useSystemStore } from "@/store";

export function useBoot() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const finishBoot = useSystemStore((state) => state.finishBoot);

  useEffect(() => {
    if (currentIndex >= bootMessages.length - 1) {
      const finish = setTimeout(() => {
        finishBoot();
      }, 1000);

      return () => clearTimeout(finish);
    }

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 800);

    return () => clearTimeout(timer);
  }, [currentIndex, finishBoot]);

  return {
    messages: bootMessages.slice(0, currentIndex + 1),
    progress: Math.round(((currentIndex + 1) / bootMessages.length) * 100),
  };
}