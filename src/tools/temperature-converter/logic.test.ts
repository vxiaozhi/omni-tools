import { describe, expect, it } from "vitest";
import { convertTemperature, convertTemperatureAll, formatTemperature } from "./logic";

describe("temperature converter", () => {
  it("converts between scales", () => {
    expect(convertTemperature(0, "celsius", "fahrenheit")).toBeCloseTo(32);
    expect(convertTemperature(32, "fahrenheit", "celsius")).toBeCloseTo(0);
    expect(convertTemperature(0, "celsius", "kelvin")).toBeCloseTo(273.15);
  });

  it("returns all scales", () => {
    const all = convertTemperatureAll(100, "celsius");
    expect(all.fahrenheit).toBeCloseTo(212);
    expect(all.kelvin).toBeCloseTo(373.15);
    expect(formatTemperature(32.126)).toBe("32.13");
  });
});
