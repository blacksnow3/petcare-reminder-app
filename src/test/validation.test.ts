import { describe, expect, it } from "vitest";
import { isValidEmail } from "@/lib/validation";

describe("isValidEmail", () => {
  it("accepts a normal email", () => {
    expect(isValidEmail("felix@example.com")).toBe(true);
  });

  it("rejects an email containing a comma", () => {
    expect(isValidEmail("felix@example,com")).toBe(false);
    expect(isValidEmail("fe,lix@example.com")).toBe(false);
  });

  it("rejects other malformed emails", () => {
    for (const bad of ["", "felix", "felix@", "@example.com", "felix@example", "fe lix@example.com", "felix@@example.com"]) {
      expect(isValidEmail(bad)).toBe(false);
    }
  });
});
