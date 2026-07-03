import { parseArArgs } from "./cli-args";

describe("parseArArgs", () => {
  it("parses command and args", () => {
    expect(parseArArgs(["claude", "--foo"])).toEqual({
      cmd: "claude",
      args: ["--foo"],
    });
  });

  it("throws on empty argv", () => {
    expect(() => parseArArgs([])).toThrow("usage: ar <command> [args...]");
  });
});
