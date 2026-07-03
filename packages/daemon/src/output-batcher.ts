// packages/daemon/src/output-batcher.ts
export class OutputBatcher {
  private buffer = "";
  private timer: NodeJS.Timeout | null = null;

  constructor(
    private readonly flushMs: number,
    private readonly onFlush: (combined: string) => void
  ) {}

  push(chunk: string): void {
    this.buffer += chunk;
    if (this.timer === null) {
      this.timer = setTimeout(() => this.flush(), this.flushMs);
    }
  }

  flush(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.buffer.length > 0) {
      this.onFlush(this.buffer);
      this.buffer = "";
    }
  }
}
