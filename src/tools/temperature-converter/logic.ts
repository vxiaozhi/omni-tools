export type TemperatureScale =
  | "kelvin"
  | "celsius"
  | "fahrenheit"
  | "rankine"
  | "delisle"
  | "newton"
  | "reaumur"
  | "romer";

const toKelvin: Record<TemperatureScale, (value: number) => number> = {
  kelvin: (value) => value,
  celsius: (value) => value + 273.15,
  fahrenheit: (value) => (value + 459.67) * (5 / 9),
  rankine: (value) => value * (5 / 9),
  delisle: (value) => 373.15 - (2 / 3) * value,
  newton: (value) => value * (100 / 33) + 273.15,
  reaumur: (value) => value * (5 / 4) + 273.15,
  romer: (value) => (value - 7.5) * (40 / 21) + 273.15
};

const fromKelvin: Record<TemperatureScale, (value: number) => number> = {
  kelvin: (value) => value,
  celsius: (value) => value - 273.15,
  fahrenheit: (value) => value * (9 / 5) - 459.67,
  rankine: (value) => value * (9 / 5),
  delisle: (value) => (3 / 2) * (373.15 - value),
  newton: (value) => (value - 273.15) * (33 / 100),
  reaumur: (value) => (value - 273.15) * (4 / 5),
  romer: (value) => (value - 273.15) * (21 / 40) + 7.5
};

export const TEMPERATURE_SCALES: { key: TemperatureScale; title: string; unit: string }[] = [
  { key: "kelvin", title: "Kelvin", unit: "K" },
  { key: "celsius", title: "Celsius", unit: "°C" },
  { key: "fahrenheit", title: "Fahrenheit", unit: "°F" },
  { key: "rankine", title: "Rankine", unit: "°R" },
  { key: "delisle", title: "Delisle", unit: "°De" },
  { key: "newton", title: "Newton", unit: "°N" },
  { key: "reaumur", title: "Réaumur", unit: "°Ré" },
  { key: "romer", title: "Rømer", unit: "°Rø" }
];

export function convertTemperature(
  value: number,
  from: TemperatureScale,
  to: TemperatureScale
): number {
  return fromKelvin[to](toKelvin[from](value));
}

export function convertTemperatureAll(
  value: number,
  from: TemperatureScale
): Record<TemperatureScale, number> {
  const kelvin = toKelvin[from](value);
  return Object.fromEntries(
    TEMPERATURE_SCALES.map(({ key }) => [key, fromKelvin[key](kelvin)])
  ) as Record<TemperatureScale, number>;
}

export function formatTemperature(value: number): string {
  if (!Number.isFinite(value)) return "";
  return String(Math.round(value * 100) / 100);
}
