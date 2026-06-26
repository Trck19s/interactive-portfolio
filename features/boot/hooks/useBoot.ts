"use client";

import { useEffect, useState } from "react";
import { bootMessages } from "../data/bootMessages";

export function useBoot() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= bootMessages.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 800);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return {
    messages: bootMessages.slice(0, currentIndex + 1),
    progress: Math.round(((currentIndex + 1) / bootMessages.length) * 100),
  };
}