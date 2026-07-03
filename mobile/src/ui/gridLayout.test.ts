import { gridColumns } from "./gridLayout";

test("columns by count", () => {
  expect(gridColumns(1)).toBe(1);
  expect(gridColumns(2)).toBe(1);
  expect(gridColumns(3)).toBe(2);
  expect(gridColumns(4)).toBe(2);
});
