export function parseArArgs(argv: string[]): { cmd: string; args: string[] } {
  if (argv.length === 0) {
    throw new Error("usage: ar <command> [args...]");
  }
  return { cmd: argv[0], args: argv.slice(1) };
}
