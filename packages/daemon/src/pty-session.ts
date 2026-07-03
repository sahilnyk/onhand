import * as pty from "node-pty";
import { randomUUID } from "crypto";

export class PtySession {
  readonly id = randomUUID().slice(0, 8);
  private proc: pty.IPty;
  constructor(cmd: string, args: string[]) {
    this.proc = pty.spawn(cmd, args, { name: "xterm-color", cols: 80, rows: 24, env: process.env as any });
  }
  onData(cb: (chunk: string) => void) { this.proc.onData(cb); }
  onExit(cb: (e: { exitCode: number }) => void) { this.proc.onExit(cb); }
  write(text: string) { this.proc.write(text); }
  kill() { this.proc.kill(); }
}
