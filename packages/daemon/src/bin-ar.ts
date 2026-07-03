#!/usr/bin/env node
import { parseArArgs } from "./cli-args";
import { startAgent } from "./start-agent";

try {
  const { cmd, args } = parseArArgs(process.argv.slice(2));
  startAgent(cmd, args);
} catch (err) {
  if (err instanceof Error) {
    console.error(err.message);
  }
  process.exit(1);
}
