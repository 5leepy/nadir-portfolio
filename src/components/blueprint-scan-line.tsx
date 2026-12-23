"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useContextMode } from "@/components/providers/context-mode-provider";

export function BlueprintScanLine() {
  const { enabled } = useContextMode();
  const prefersReducedMotion = useReducedMotion();
  const prevRef = useRef(enabled);
  const [pulseId, setPulseId] = useState(0);

  useEffect(() => {
    if (!prevRef.current && enabled && !prefersReducedMotion) {
      setPulseId((id) => id + 1);
    }
    prevRef.current = enabled;
  }, [enabled, prefersReducedMotion]);

  if (pulseId === 0 || prefersReducedMotion) return null;

  return (
    <motion.div
      key={pulseId}
      aria-hidden="true"
      initial={{ y: "-10vh", opacity: 0.9 }}
      animate={{ y: "110vh", opacity: [0.9, 0.85, 0] }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px bg-blueprint shadow-[0_0_16px_1px_rgba(47,93,138,0.45)]"
    />
  );
}
