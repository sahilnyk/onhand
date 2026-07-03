import { encode, decode } from "./messages";
test("round-trips an input message", () => {
  const msg = { type: "input", id: "t1", text: "hello\n" } as const;
  expect(decode(encode(msg))).toEqual(msg);
});
