import { parsePairPayload } from "./session";

test("parses QR payload", () => {
  expect(parsePairPayload('{"relay":"wss://r","pairingToken":"abc123"}'))
    .toEqual({ relay: "wss://r", pairingToken: "abc123" });
});
