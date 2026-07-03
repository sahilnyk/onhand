import type { ServerMessage, TerminalStatus } from "@agentremote/protocol";
export type Term = { title: string; status: TerminalStatus; buffer: string };
export type State = { terminals: Record<string, Term>; focusedId: string | null };
export const initial: State = { terminals: {}, focusedId: null };

export type Action = ServerMessage | { type: "focus"; id: string };

export function reduce(s: State, m: Action): State {
  if (m.type === "focus") {
    return s.terminals[m.id] ? { ...s, focusedId: m.id } : s;
  }
  switch (m.type) {
    case "terminal.add":
      return { terminals: { ...s.terminals, [m.id]: { title: m.title, status: "ready", buffer: "" } }, focusedId: s.focusedId ?? m.id };
    case "terminal.remove": {
      const { [m.id]: _, ...rest } = s.terminals;
      return { terminals: rest, focusedId: s.focusedId === m.id ? Object.keys(rest)[0] ?? null : s.focusedId };
    }
    case "terminal.data": {
      const t = s.terminals[m.id]; if (!t) return s;
      return { ...s, terminals: { ...s.terminals, [m.id]: { ...t, buffer: (t.buffer + m.chunk).slice(-8000) } } };
    }
    case "terminal.status": {
      const t = s.terminals[m.id]; if (!t) return s;
      return { ...s, terminals: { ...s.terminals, [m.id]: { ...t, status: m.status } } };
    }
    default: return s;
  }
}
