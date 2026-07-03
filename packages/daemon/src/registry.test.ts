import { Registry } from "./registry";

test("adds and lists a session", () => {
  const r = new Registry();
  const fake: any = { id: "abc" };
  r.add(fake);
  expect(r.list().map((s) => s.id)).toEqual(["abc"]);
  r.remove("abc");
  expect(r.list()).toEqual([]);
});
