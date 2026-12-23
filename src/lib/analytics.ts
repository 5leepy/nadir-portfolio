import { sendGAEvent } from "@next/third-parties/google";

type EventParamValue = string | number | boolean;

export function trackEvent(
  eventName: string,
  params?: Record<string, EventParamValue>
): void {
  if (typeof window === "undefined") return;
  try {
    sendGAEvent("event", eventName, params ?? {});
  } catch {
    // Ignore when GA script is blocked or unavailable
  }
}
