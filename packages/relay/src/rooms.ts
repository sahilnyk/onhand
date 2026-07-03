export type WsLike = { send(data: string): void };
type Role = "phone" | "daemon";

export class Rooms {
  private members = new Map<string, { role: Role; ws: WsLike }[]>();
  join(token: string, role: Role, ws: WsLike) {
    const arr = this.members.get(token) ?? [];
    arr.push({ role, ws });
    this.members.set(token, arr);
  }
  peer(token: string, from: Role): WsLike[] {
    const other: Role = from === "phone" ? "daemon" : "phone";
    return (this.members.get(token) ?? []).filter((m) => m.role === other).map((m) => m.ws);
  }
  leave(ws: WsLike) {
    for (const [t, arr] of this.members) {
      const next = arr.filter((m) => m.ws !== ws);
      if (next.length) this.members.set(t, next); else this.members.delete(t);
    }
  }
}
