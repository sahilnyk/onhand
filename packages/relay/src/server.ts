import { WebSocketServer, WebSocket } from "ws";
import { randomUUID } from "crypto";
import { decode, encode } from "@agentremote/protocol";
import { Rooms } from "./rooms";

const PORT = Number(process.env.PORT ?? 8080);
const rooms = new Rooms();
// pairingToken -> deviceToken issued to a daemon awaiting a phone
const pending = new Map<string, string>();

const wss = new WebSocketServer({ port: PORT });
wss.on("connection", (ws: WebSocket) => {
  let token: string | null = null;
  ws.on("message", (raw) => {
    const msg = decode(raw.toString());
    if (msg.type === "daemon.hello") {
      token = msg.deviceToken; rooms.join(token, "daemon", ws); return;
    }
    if (msg.type === "phone.hello") {
      token = msg.deviceToken; rooms.join(token, "phone", ws); return;
    }
    if (msg.type === "pair.request") {
      const dev = pending.get(msg.pairingToken);
      if (dev) { token = dev; rooms.join(dev, "phone", ws); ws.send(encode({ type: "paired", deviceToken: dev })); }
      return;
    }
    if (token) {
      const from = "input" in msg || msg.type === "input" || msg.type === "resize" ? "phone" : "daemon";
      rooms.peer(token, from).forEach((p) => p.send(raw.toString()));
    }
  });
  ws.on("close", () => rooms.leave(ws));
});
export function issuePairing(): { pairingToken: string; deviceToken: string } {
  const pairingToken = randomUUID().slice(0, 6);
  const deviceToken = randomUUID();
  pending.set(pairingToken, deviceToken);
  return { pairingToken, deviceToken };
}
console.log(`relay listening on ${PORT}`);
