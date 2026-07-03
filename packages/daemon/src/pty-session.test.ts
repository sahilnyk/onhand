import { PtySession } from "./pty-session";
test("echoes text written to the shell", (done) => {
  const s = new PtySession("bash", []);
  let out = "";
  s.onData((c) => { out += c; if (out.includes("ping-pong")) { s.kill(); done(); } });
  setTimeout(() => s.write("echo ping-pong\n"), 200);
});
