"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ContextModeValue {
  enabled: boolean;
  toggle: () => void;
  setEnabled: (value: boolean) => void;
}

const ContextModeContext = createContext<ContextModeValue | null>(null);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  if (target.closest('[contenteditable="true"]')) return true;
  return false;
}

export function ContextModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [enabled, setEnabled] = useState(false);

  const toggle = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.contextMode = enabled ? "on" : "off";
  }, [enabled]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.repeat) return;
      if (isEditableTarget(event.target)) return;
      if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        toggle();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  const value = useMemo(
    () => ({ enabled, toggle, setEnabled }),
    [enabled, toggle]
  );

  return (
    <ContextModeContext.Provider value={value}>
      {children}
    </ContextModeContext.Provider>
  );
}

export function useContextMode(): ContextModeValue {
  const ctx = useContext(ContextModeContext);
  if (!ctx) {
    throw new Error("useContextMode must be used inside ContextModeProvider");
  }
  return ctx;
}
