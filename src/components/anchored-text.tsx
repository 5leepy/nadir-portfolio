"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale, RichSegment } from "@/content/types";

interface AnchoredTextProps {
  segments: readonly RichSegment[];
  locale: Locale;
  className?: string;
}

export function AnchoredText({
  segments,
  locale,
  className,
}: AnchoredTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevLocaleRef = useRef<Locale>(locale);
  const [didSwitch, setDidSwitch] = useState(false);

  useEffect(() => {
    if (prevLocaleRef.current !== locale) {
      prevLocaleRef.current = locale;
      setDidSwitch(true);
    }
  }, [locale]);

  const shouldAnimate = didSwitch && !prefersReducedMotion;

  return (
    <span className={className}>
      {segments.map((segment, index) => {
        if (typeof segment === "string") {
          return (
            <motion.span
              key={`prose-${locale}-${index}`}
              initial={
                shouldAnimate
                  ? { opacity: 0, filter: "blur(3px)", y: 3 }
                  : false
              }
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                duration: shouldAnimate ? 0.22 : 0,
                delay: shouldAnimate ? Math.min(index * 0.015, 0.09) : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline"
            >
              {segment}
            </motion.span>
          );
        }

        return (
          <motion.span
            key={`anchor-${segment.anchor}-${index}`}
            data-tech-anchor="true"
            animate={
              shouldAnimate
                ? {
                    scale: [1, 1.03, 1],
                  }
                : undefined
            }
            transition={{
              duration: shouldAnimate ? 0.28 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block align-baseline font-medium"
          >
            {segment.anchor}
          </motion.span>
        );
      })}
    </span>
  );
}
