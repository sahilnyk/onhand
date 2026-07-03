import type { PtySession } from "./pty-session";

export class Registry {
  private map = new Map<string, PtySession>();
  add(s: PtySession) { this.map.set(s.id, s); }
  remove(id: string) { this.map.delete(id); }
  get(id: string) { return this.map.get(id); }
  list() { return [...this.map.values()]; }
}
