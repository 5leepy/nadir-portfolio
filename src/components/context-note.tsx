"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface ContextNoteProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function ContextNote({ label, children, className }: ContextNoteProps) {
  const { enabled } = useContextMode();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {enabled && (
        <motion.aside
          data-context-note="true"
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0, y: -4 }
          }
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`overflow-hidden ${className ?? ""}`}
        >
          <div className="mt-4 rounded-r-md border border-blueprint-border border-l-2 border-l-blueprint bg-blueprint-surface px-4 py-3 font-mono text-[12px] leading-relaxed text-[#223B55]">
            <div className="mb-1 flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-blueprint uppercase">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-blueprint" />
              {label}
            </div>
            <div className="font-sans text-[13px] leading-relaxed text-[#263C54]">
              {children}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
