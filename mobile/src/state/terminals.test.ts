// mobile/src/state/terminals.test.ts
import { reduce, initial } from "./terminals";
test("terminal.add then terminal.data accumulates buffer", () => {
  let s = reduce(initial, { type: "terminal.add", id: "t1", title: "claude" });
  s = reduce(s, { type: "terminal.data", id: "t1", chunk: "hello" });
  expect(s.terminals["t1"].buffer).toBe("hello");
  expect(s.focusedId).toBe("t1");
});

test("focus action sets focusedId to existing terminal", () => {
  let s = reduce(initial, { type: "terminal.add", id: "t1", title: "claude" });
  s = reduce(s, { type: "terminal.add", id: "t2", title: "bash" });
  s = reduce(s, { type: "focus", id: "t2" });
  expect(s.focusedId).toBe("t2");
});

test("focus action ignores unknown terminal", () => {
  let s = reduce(initial, { type: "terminal.add", id: "t1", title: "claude" });
  s = reduce(s, { type: "focus", id: "unknown" });
  expect(s.focusedId).toBe("t1");
});
