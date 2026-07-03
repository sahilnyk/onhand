import { encode, decode, ServerMessage, ClientMessage } from "@agentremote/protocol";
export function connect(url: string, deviceToken: string, onServer: (m: ServerMessage) => void) {
  const ws = new WebSocket(url);
  ws.onopen = () => ws.send(encode({ type: "phone.hello", deviceToken, role: "phone" } as any));
  ws.onmessage = (e) => onServer(decode(String(e.data)) as ServerMessage);
  return { send: (m: ClientMessage) => ws.send(encode(m)) };
}
