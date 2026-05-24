"use client";
import { useEffect } from "react";

export default function CursorManager() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const moveCursor = (e: MouseEvent) => {
      if (cursor) cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);
  return null;
}