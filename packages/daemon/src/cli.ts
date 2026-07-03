#!/usr/bin/env node
import { PtySession } from "./pty-session";
import { StatusTracker } from "./status";

const [, , sub, ...cmd] = process.argv;
if (sub !== "run" || cmd.length === 0) {
  console.error("usage: agentremote run <command> [args...]");
  process.exit(1);
}
const session = new PtySession(cmd[0], cmd.slice(1));
const status = new StatusTracker();
status.onChange((s) => process.stderr.write(`\n[status:${s}]\n`));
session.onData((c) => { process.stdout.write(c); status.feed(c); });
process.stdin.setRawMode?.(true);
process.stdin.on("data", (d) => session.write(d.toString()));
