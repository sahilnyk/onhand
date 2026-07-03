import type { TerminalStatus } from "@agentremote/protocol";

export function statusColor(s: TerminalStatus): string {
  switch (s) {
    case "ready":
      return "#3ddc84";
    case "working":
      return "#ffb020";
    case "error":
      return "#ff4d4f";
    case "input":
      return "#7c5cff";
  }
}
