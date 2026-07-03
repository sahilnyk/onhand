// packages/daemon/src/status.test.ts
import { StatusTracker } from "./status";
test("marks input when a yes/no prompt appears", () => {
  const t = new StatusTracker(); let last = "";
  t.onChange((s) => (last = s));
  t.feed("Proceed? (y/n) ");
  expect(last).toBe("input");
});
test("marks working when generic output flows", () => {
  const t = new StatusTracker(); let last = "";
  t.onChange((s) => (last = s));
  t.feed("compiling module foo...");
  expect(last).toBe("working");
});
