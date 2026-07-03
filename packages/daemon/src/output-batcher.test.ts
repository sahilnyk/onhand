// packages/daemon/src/output-batcher.test.ts
import { OutputBatcher } from "./output-batcher";

describe("OutputBatcher", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test("pushing multiple chunks within window results in one flush call", () => {
    const flushed: string[] = [];
    const batcher = new OutputBatcher(40, (combined) => flushed.push(combined));

    batcher.push("a");
    batcher.push("b");
    expect(flushed).toEqual([]);

    jest.advanceTimersByTime(40);
    expect(flushed).toEqual(["ab"]);
  });

  test("after a flush, a later push schedules a new flush", () => {
    const flushed: string[] = [];
    const batcher = new OutputBatcher(40, (combined) => flushed.push(combined));

    batcher.push("first");
    jest.advanceTimersByTime(40);
    expect(flushed).toEqual(["first"]);

    batcher.push("second");
    jest.advanceTimersByTime(40);
    expect(flushed).toEqual(["first", "second"]);
  });

  test("empty buffer does not call onFlush", () => {
    const flushed: string[] = [];
    const batcher = new OutputBatcher(40, (combined) => flushed.push(combined));

    jest.advanceTimersByTime(100);
    expect(flushed).toEqual([]);
  });

  test("manual flush() forces immediate send", () => {
    const flushed: string[] = [];
    const batcher = new OutputBatcher(40, (combined) => flushed.push(combined));

    batcher.push("immediate");
    batcher.flush();
    expect(flushed).toEqual(["immediate"]);
  });
});
