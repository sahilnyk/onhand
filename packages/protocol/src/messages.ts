export type TerminalStatus = "ready" | "working" | "error" | "input";

// daemon -> relay -> phone
export type ServerMessage =
  | { type: "terminal.add"; id: string; title: string }
  | { type: "terminal.remove"; id: string }
  | { type: "terminal.data"; id: string; chunk: string }
  | { type: "terminal.status"; id: string; status: TerminalStatus }
  | { type: "paired"; deviceToken: string };

// phone -> relay -> daemon
export type ClientMessage =
  | { type: "input"; id: string; text: string }
  | { type: "resize"; id: string; cols: number; rows: number };

// pairing / auth envelope (both directions, relay-handled)
export type AuthMessage =
  | { type: "pair.request"; pairingToken: string; role: "phone" }
  | { type: "daemon.hello"; deviceToken: string; role: "daemon" }
  | { type: "phone.hello"; deviceToken: string; role: "phone" };

export type AnyMessage = ServerMessage | ClientMessage | AuthMessage;

export function encode(m: AnyMessage): string { return JSON.stringify(m); }
export function decode(s: string): AnyMessage { return JSON.parse(s) as AnyMessage; }
