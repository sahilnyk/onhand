import type { TerminalStatus } from "@agentremote/protocol";

export function statusColor(s: TerminalStatus): string {
  return { ready: "#3ddc84", working: "#ffb020", error: "#ff4d4f", input: "#7c5cff" }[s];
}
