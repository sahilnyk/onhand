#!/usr/bin/env node
import { startAgent } from "./start-agent";

const [, , sub, ...cmd] = process.argv;
if (sub !== "run" || cmd.length === 0) {
  console.error("usage: agentremote run <command> [args...]");
  process.exit(1);
}
startAgent(cmd[0], cmd.slice(1));
