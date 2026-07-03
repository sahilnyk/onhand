// packages/relay/src/rooms.test.ts
import { Rooms } from "./rooms";
test("routes daemon message to the paired phone", () => {
  const rooms = new Rooms();
  const got: string[] = [];
  const phone = { send: (d: string) => got.push(d) };
  const daemon = { send: () => {} };
  rooms.join("tok", "phone", phone);
  rooms.join("tok", "daemon", daemon);
  rooms.peer("tok", "daemon").forEach((p) => p.send("hi-phone"));
  expect(got).toEqual(["hi-phone"]);
});
