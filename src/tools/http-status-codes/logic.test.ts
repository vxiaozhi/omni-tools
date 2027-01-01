import { describe, expect, it } from "vitest";
import { HTTP_STATUS_CODES, searchHttpStatusCodes } from "./logic";

describe("http status codes", () => {
  it("contains standard HTTP and WebDAV codes", () => {
    expect(HTTP_STATUS_CODES.some((entry) => entry.code === 418)).toBe(true);
    expect(HTTP_STATUS_CODES.some((entry) => entry.code === 207 && entry.type === "WebDav")).toBe(true);
    expect(new Set(HTTP_STATUS_CODES.map((entry) => entry.code)).size).toBe(HTTP_STATUS_CODES.length);
  });

  it("searches by number and text", () => {
    expect(searchHttpStatusCodes("404")[0]?.codes[0]?.name).toBe("Not Found");
    expect(searchHttpStatusCodes("teapot")[0]?.codes[0]?.code).toBe(418);
  });
});
