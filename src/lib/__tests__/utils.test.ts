import { describe, expect, test } from "bun:test";
import { cn } from "../utils";

describe("cn", () => {
  test("joins classes and drops falsy values", () => {
    // Arrange
    const isActive = false;

    // Act
    const result = cn("px-2", isActive && "bg-primary", undefined, "text-sm");

    // Assert
    expect(result).toBe("px-2 text-sm");
  });

  test("lets the later Tailwind class win on conflict", () => {
    // Arrange
    const base = "px-2 py-1";
    const override = "px-4";

    // Act
    const result = cn(base, override);

    // Assert
    expect(result).toBe("py-1 px-4");
  });
});
