import { describe, expect, it } from "vitest";
import { computeChmodOctal, computeChmodSymbolic } from "./logic";

describe("chmod calculator", () => {
  it("computes octal and symbolic representations", () => {
    const permissions = {
      owner: { read: true, write: true, execute: true },
      group: { read: true, write: false, execute: true },
      public: { read: true, write: false, execute: false }
    };
    expect(computeChmodOctal(permissions)).toBe("754");
    expect(computeChmodSymbolic(permissions)).toBe("rwxr-xr--");
  });
});
