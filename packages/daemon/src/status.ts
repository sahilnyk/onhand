import type { TerminalStatus } from "@agentremote/protocol";

const INPUT_RE = /\((y\/n|yes\/no)\)|\?\s*$|press enter|continue\?/i;
const ERROR_RE = /error:|traceback|fatal:|command not found/i;

export class StatusTracker {
  private cb: (s: TerminalStatus) => void = () => {};
  private timer: NodeJS.Timeout | null = null;
  private current: TerminalStatus = "ready";
  onChange(cb: (s: TerminalStatus) => void) { this.cb = cb; }
  private set(s: TerminalStatus) { if (s !== this.current) { this.current = s; this.cb(s); } }
  feed(chunk: string) {
    if (ERROR_RE.test(chunk)) { this.set("error"); return; }
    if (INPUT_RE.test(chunk)) { this.set("input"); return; }
    this.set("working");
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.set("ready"), 600);
  }
}
