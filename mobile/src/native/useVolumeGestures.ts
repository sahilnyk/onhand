import { useEffect, useRef } from "react";
import { VolumeManager } from "react-native-volume-manager";

export type VolumeEvent = { key: "up" | "down"; downMs: number };

export function classifyVolume(e: VolumeEvent): "next" | "prev" | "talk-start" {
  if (e.key === "up" && e.downMs >= 400) return "talk-start";
  return e.key === "up" ? "next" : "prev";
}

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
