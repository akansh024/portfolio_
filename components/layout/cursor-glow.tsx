"use client";

import { useEffect, useState } from "react";

import { motion, useSpring } from "framer-motion";

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(-200, { damping: 28, stiffness: 260 });
  const y = useSpring(-200, { damping: 28, stiffness: 260 });

  useEffect(() => {
    const media = window.matchMedia("(pointer:fine)");
    setEnabled(media.matches);

    const move = (event: MouseEvent) => {
      x.set(event.clientX - 140);
      y.set(event.clientY - 140);
    };

    if (media.matches) {
      window.addEventListener("mousemove", move);
    }

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, [x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[150] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(198,227,255,0.16),rgba(142,192,255,0.08)_26%,transparent_70%)] blur-3xl"
    />
  );
}
