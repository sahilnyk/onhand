import WebSocket from "ws";
import { encode, decode, ServerMessage, ClientMessage } from "@agentremote/protocol";

export class RelayClient {
  private ws: WebSocket;
  private cb: (m: ClientMessage) => void = () => {};
  private queue: string[] = [];
  constructor(url: string, deviceToken: string, inject?: WebSocket) {
    this.ws = inject ?? new WebSocket(url);
    const hello = () => {
      this.ws.send(encode({ type: "daemon.hello", deviceToken, role: "daemon" } as any));
      this.flushQueue();
    };
    this.ws.on?.("open", hello);
    if ((this.ws as any).readyState === 1) hello();
    this.ws.on?.("message", (d: any) => this.handleRaw(d.toString()));
  }
  private flushQueue() {
    while (this.queue.length > 0) {
      const msg = this.queue.shift()!;
      this.ws.send(msg);
    }
  }
  private raw(m: any) {
    const encoded = encode(m);
    if ((this.ws as any).readyState === 1) {
      this.ws.send(encoded);
    } else {
      this.queue.push(encoded);
    }
  }
  private handleRaw(s: string) {
    const m = decode(s) as ClientMessage;
    if (m.type === "input" || m.type === "resize") this.cb(m);
  }
  send(m: ServerMessage) { this.raw(m); }
  onClientMessage(cb: (m: ClientMessage) => void) { this.cb = cb; }
}
