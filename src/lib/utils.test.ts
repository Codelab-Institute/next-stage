import { describe, expect, test } from "bun:test";
import { cn } from "./utils";

describe("cn", () => {
  test("joins classes and drops falsy values", () => {
    expect(cn("px-2", false, undefined, "text-sm")).toBe("px-2 text-sm");
  });

  test("lets the later Tailwind class win on conflict", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });
});
