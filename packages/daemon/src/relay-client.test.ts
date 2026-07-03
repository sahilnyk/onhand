import { RelayClient } from "./relay-client";
test("emits parsed client messages", () => {
  const rc = new RelayClient("ws://x", "tok", { fake: true } as any);
  let got: any = null;
  rc.onClientMessage((m) => (got = m));
  (rc as any).handleRaw(JSON.stringify({ type: "input", id: "t1", text: "hi" }));
  expect(got).toEqual({ type: "input", id: "t1", text: "hi" });
});
