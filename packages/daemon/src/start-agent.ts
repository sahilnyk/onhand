import { PtySession } from "./pty-session";
import { StatusTracker } from "./status";
import QR from "qrcode-terminal";
import { RelayClient } from "./relay-client";
import { OutputBatcher } from "./output-batcher";

export function startAgent(cmd: string, args: string[]): void {
  const session = new PtySession(cmd, args);
  const status = new StatusTracker();
  status.onChange((s) => process.stderr.write(`\n[status:${s}]\n`));
  session.onData((c) => { process.stdout.write(c); status.feed(c); });
  process.stdin.setRawMode?.(true);
  process.stdin.on("data", (d) => session.write(d.toString()));

  const RELAY = process.env.RELAY_URL ?? "ws://localhost:8080";
  const deviceToken = process.env.DEVICE_TOKEN;
  const pairingToken = process.env.PAIRING_TOKEN;
  if (!deviceToken || !pairingToken) {
    console.error("Set DEVICE_TOKEN and PAIRING_TOKEN env vars (get them from the relay).");
    process.exit(1);
  }
  const relay = new RelayClient(RELAY, deviceToken);
  relay.send({ type: "terminal.add", id: session.id, title: [cmd, ...args].join(" ") });
  const batcher = new OutputBatcher(40, (combined) => {
    relay.send({ type: "terminal.data", id: session.id, chunk: combined });
  });
  session.onData((c) => batcher.push(c));
  session.onExit(() => { batcher.flush(); });
  status.onChange((s) => relay.send({ type: "terminal.status", id: session.id, status: s }));
  relay.onClientMessage((m) => { if (m.type === "input" && m.id === session.id) session.write(m.text); });
  QR.generate(JSON.stringify({ relay: RELAY, pairingToken }), { small: true });
}
