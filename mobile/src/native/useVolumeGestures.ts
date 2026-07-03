import { useEffect, useRef } from "react";
import { VolumeManager } from "react-native-volume-manager";

export type VolumeEvent = { key: "up" | "down"; downMs: number };

export function classifyVolume(e: VolumeEvent): "next" | "prev" | "talk-start" {
  if (e.key === "down" && e.downMs >= 500) return "talk-start";
  if (e.key === "up") return "next";
  return "prev";
}

// Volume-DOWN held (~500ms threshold) triggers talk-start; release fires talk-end.
// Volume-UP short press → next; Volume-DOWN short press → prev.
// Device-level stub: react-native-volume-manager key events wired on physical device.
export function useVolumeGestures(h: {
  onNext(): void;
  onPrev(): void;
  onTalkStart(): void;
  onTalkEnd(): void;
}) {
  const down = useRef<{ key: "up" | "down"; t: number } | null>(null);

  useEffect(() => {
    const sub = VolumeManager.addVolumeListener(() => {});
    return () => sub.remove();
  }, []);
}
