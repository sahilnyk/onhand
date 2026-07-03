import { statusColor } from "./statusColor";

test("maps statuses to colors", () => {
  expect(statusColor("ready")).toBe("#3ddc84");
  expect(statusColor("working")).toBe("#ffb020");
  expect(statusColor("error")).toBe("#ff4d4f");
  expect(statusColor("input")).toBe("#7c5cff");
});
