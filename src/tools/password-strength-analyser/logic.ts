export function getCharsetLength(password: string): number {
  let length = 0;
  if (/[a-z]/.test(password)) length += 26;
  if (/[A-Z]/.test(password)) length += 26;
  if (/\d/.test(password)) length += 10;
  if (/\W|_/.test(password)) length += 32;
  return length;
}

function formatExponential(value: number): string {
  const [base, exponent] = value.toString().split("e");
  const numeric = Number.parseFloat(base);
  const prettyBase = numeric % 1 === 0 ? numeric.toLocaleString() : numeric.toFixed(2);
  return exponent ? `${prettyBase}e${exponent}` : prettyBase;
}

export function humanFriendlyDuration(seconds: number): string {
  if (seconds <= 0.001) return "Instantly";
  if (seconds <= 1) return "Less than a second";
  const units = [
    { unit: "millennium", seconds: 31536000000, plural: "millennia", format: formatExponential },
    { unit: "century", seconds: 3153600000, plural: "centuries", format: (value: number) => value.toLocaleString() },
    { unit: "decade", seconds: 315360000, plural: "decades", format: (value: number) => value.toLocaleString() },
    { unit: "year", seconds: 31536000, plural: "years", format: (value: number) => value.toLocaleString() },
    { unit: "month", seconds: 2592000, plural: "months", format: (value: number) => value.toLocaleString() },
    { unit: "week", seconds: 604800, plural: "weeks", format: (value: number) => value.toLocaleString() },
    { unit: "day", seconds: 86400, plural: "days", format: (value: number) => value.toLocaleString() },
    { unit: "hour", seconds: 3600, plural: "hours", format: (value: number) => value.toLocaleString() },
    { unit: "minute", seconds: 60, plural: "minutes", format: (value: number) => value.toLocaleString() },
    { unit: "second", seconds: 1, plural: "seconds", format: (value: number) => value.toLocaleString() }
  ];
  let remaining = seconds;
  const parts: string[] = [];
  for (const item of units) {
    const quantity = Math.floor(remaining / item.seconds);
    remaining %= item.seconds;
    if (quantity > 0) parts.push(`${item.format(quantity)} ${quantity > 1 ? item.plural : item.unit}`);
    if (parts.length === 2) break;
  }
  return parts.join(", ");
}

export function getPasswordCrackTimeEstimation(password: string, guessesPerSecond = 1e9) {
  const charsetLength = getCharsetLength(password);
  const passwordLength = password.length;
  const entropy = password === "" ? 0 : Math.log2(Math.max(charsetLength, 1)) * passwordLength;
  const secondsToCrack = 2 ** entropy / guessesPerSecond;
  return {
    entropy,
    charsetLength,
    passwordLength,
    secondsToCrack,
    crackDurationFormatted: humanFriendlyDuration(secondsToCrack),
    score: Math.min(entropy / 128, 1)
  };
}
