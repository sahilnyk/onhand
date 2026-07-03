// mobile/src/native/gestureIntent.test.ts
jest.mock("react-native-volume-manager", () => ({
  VolumeManager: {
    addVolumeListener: jest.fn(),
  },
}));

import { classifyVolume } from "./useVolumeGestures";

test("short up = next, short down = prev", () => {
  expect(classifyVolume({ key: "up", downMs: 120 })).toBe("next");
  expect(classifyVolume({ key: "down", downMs: 120 })).toBe("prev");
});

test("long up = talk", () => {
  expect(classifyVolume({ key: "up", downMs: 500 })).toBe("talk-start");
});
