import { fail, formatNumber, ok } from "./helpers";
import type { Copy, FieldValue, Locale, ToolResult } from "./types";

type Token =
  | { type: "number"; value: number }
  | { type: "identifier"; value: string }
  | { type: "operator"; value: string }
  | { type: "end"; value: "" };

const functions: Record<string, (...args: number[]) => number> = {
  abs: Math.abs,
  acos: Math.acos,
  asin: Math.asin,
  atan: Math.atan,
  atan2: Math.atan2,
  cbrt: Math.cbrt,
  ceil: Math.ceil,
  clamp: (value, min, max) => Math.min(max, Math.max(min, value)),
  cos: Math.cos,
  exp: Math.exp,
  floor: Math.floor,
  factorial: (value) => {
    const n = Math.max(0, Math.min(170, Math.trunc(value)));
    let result = 1;
    for (let index = 2; index <= n; index++) result *= index;
    return result;
  },
  fib: (value) => {
    const n = Math.max(0, Math.min(1476, Math.trunc(value)));
    let a = 0, b = 1;
    for (let index = 0; index < n; index++) [a, b] = [b, a + b];
    return a;
  },
  gcd: (...values) => {
    let result = Math.abs(Math.trunc(values[0] ?? 0));
    for (const value of values.slice(1)) {
      let a = result, b = Math.abs(Math.trunc(value));
      while (b) [a, b] = [b, a % b];
      result = a;
    }
    return result;
  },
  isprime: (value) => {
    const n = Math.trunc(value);
    if (n < 2) return 0;
    if (n % 2 === 0) return n === 2 ? 1 : 0;
    for (let divisor = 3; divisor * divisor <= n; divisor += 2) {
      if (n % divisor === 0) return 0;
    }
    return 1;
  },
  lcm: (...values) => {
    const gcdOf = (a: number, b: number) => {
      let x = Math.abs(a), y = Math.abs(b);
      while (y) [x, y] = [y, x % y];
      return x;
    };
    return values.reduce((result, value) => (result === 0 || value === 0 ? 0 : Math.abs(result * value) / gcdOf(result, value)), 1);
  },
  if: (condition, yes, no) => (condition ? yes : no),
  log: Math.log10,
  ln: Math.log,
  log2: Math.log2,
  max: Math.max,
  mean: (...values) => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length),
  median: (...values) => {
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  },
  min: Math.min,
  pow: Math.pow,
  round: (value, digits = 0) => {
    const scale = 10 ** Math.trunc(digits);
    return Math.round(value * scale) / scale;
  },
  sign: Math.sign,
  sin: Math.sin,
  sqrt: Math.sqrt,
  stdev: (...values) => {
    const mean = values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);
    return Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / Math.max(1, values.length));
  },
  tan: Math.tan,
  trunc: Math.trunc
};

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    if (/\s/.test(char)) {
      index++;
      continue;
    }
    const number = source.slice(index).match(/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    if (number) {
      tokens.push({ type: "number", value: Number(number[0]) });
      index += number[0].length;
      continue;
    }
    const identifier = source.slice(index).match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (identifier) {
      tokens.push({ type: "identifier", value: identifier[0] });
      index += identifier[0].length;
      continue;
    }
    const two = source.slice(index, index + 2);
    if (["<=", ">=", "==", "!=", "&&", "||", "**"].includes(two)) {
      tokens.push({ type: "operator", value: two === "**" ? "^" : two });
      index += 2;
      continue;
    }
    if ("+-*/%^(),?:<>!".includes(char)) {
      tokens.push({ type: "operator", value: char });
      index++;
      continue;
    }
    throw new Error(`Unexpected character: ${char}`);
  }
  tokens.push({ type: "end", value: "" });
  return tokens;
}

class Parser {
  private index = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly env: Record<string, number>
  ) {}

  parse(): number {
    const value = this.conditional();
    if (this.current().type !== "end") {
      throw new Error(`Unexpected token: ${this.current().value}`);
    }
    return value;
  }

  private current(): Token {
    return this.tokens[this.index] ?? { type: "end", value: "" };
  }

  private matchOperator(value: string): boolean {
    const token = this.current();
    if (token.type === "operator" && token.value === value) {
      this.index++;
      return true;
    }
    return false;
  }

  private expectOperator(value: string): void {
    if (!this.matchOperator(value)) throw new Error(`Expected ${value}`);
  }

  private conditional(): number {
    const condition = this.logicalOr();
    if (!this.matchOperator("?")) return condition;
    const yes = this.conditional();
    this.expectOperator(":");
    const no = this.conditional();
    return condition ? yes : no;
  }

  private logicalOr(): number {
    let left = this.logicalAnd();
    while (this.matchOperator("||")) {
      const right = this.logicalAnd();
      left = left || right ? 1 : 0;
    }
    return left;
  }

  private logicalAnd(): number {
    let left = this.comparison();
    while (this.matchOperator("&&")) {
      const right = this.comparison();
      left = left && right ? 1 : 0;
    }
    return left;
  }

  private comparison(): number {
    let left = this.additive();
    while (true) {
      const token = this.current();
      if (
        token.type !== "operator" ||
        !["<", "<=", ">", ">=", "==", "!="].includes(token.value)
      ) {
        return left;
      }
      this.index++;
      const right = this.additive();
      switch (token.value) {
        case "<":
          left = left < right ? 1 : 0;
          break;
        case "<=":
          left = left <= right ? 1 : 0;
          break;
        case ">":
          left = left > right ? 1 : 0;
          break;
        case ">=":
          left = left >= right ? 1 : 0;
          break;
        case "==":
          left = left === right ? 1 : 0;
          break;
        default:
          left = left !== right ? 1 : 0;
      }
    }
  }

  private additive(): number {
    let left = this.multiplicative();
    while (true) {
      if (this.matchOperator("+")) left += this.multiplicative();
      else if (this.matchOperator("-")) left -= this.multiplicative();
      else return left;
    }
  }

  private multiplicative(): number {
    let left = this.power();
    while (true) {
      if (this.matchOperator("*")) left *= this.power();
      else if (this.matchOperator("/")) left /= this.power();
      else if (this.matchOperator("%")) left %= this.power();
      else return left;
    }
  }

  private power(): number {
    const base = this.unary();
    if (this.matchOperator("^")) return base ** this.power();
    return base;
  }

  private unary(): number {
    if (this.matchOperator("+")) return this.unary();
    if (this.matchOperator("-")) return -this.unary();
    if (this.matchOperator("!")) return this.unary() ? 0 : 1;
    return this.primary();
  }

  private primary(): number {
    const token = this.current();
    if (token.type === "number") {
      this.index++;
      return token.value;
    }
    if (token.type === "identifier") {
      this.index++;
      if (this.matchOperator("(")) {
        const args: number[] = [];
        if (!this.matchOperator(")")) {
          do {
            args.push(this.conditional());
          } while (this.matchOperator(","));
          this.expectOperator(")");
        }
        const fn = functions[token.value];
        if (!fn) throw new Error(`Unknown function: ${token.value}`);
        return fn(...args);
      }
      if (!(token.value in this.env)) throw new Error(`Unknown value: ${token.value}`);
      return this.env[token.value];
    }
    if (this.matchOperator("(")) {
      const value = this.conditional();
      this.expectOperator(")");
      return value;
    }
    throw new Error("Invalid expression");
  }
}

export function evaluateFormula(expression: string, values: Record<string, number>): number {
  const parser = new Parser(tokenize(expression), values);
  const result = parser.parse();
  if (!Number.isFinite(result)) throw new Error("The calculation did not produce a finite number");
  return result;
}

export interface FormulaOutput {
  label: Copy;
  expression: string;
  suffix?: string;
  digits?: number;
}

export interface FormulaValidation {
  expression: string;
  error: Copy;
}

export interface FormulaConfig {
  outputs: FormulaOutput[];
  validations?: FormulaValidation[];
  note?: Copy;
}

function numericEnv(values: Record<string, FieldValue>): Record<string, number> {
  const env: Record<string, number> = {};
  for (const [key, value] of Object.entries(values)) {
    if (typeof value === "boolean") env[key] = value ? 1 : 0;
    else if (typeof value === "number") env[key] = value;
    else env[key] = value.trim() === "" ? Number.NaN : Number(value);
  }
  return env;
}

export function createFormulaRunner(config: FormulaConfig) {
  return (
    values: Record<string, FieldValue>,
    locale: Locale = "en"
  ): ToolResult => {
    try {
      const env = numericEnv(values);
      if (Object.values(env).some((value) => Number.isNaN(value))) {
        return fail("A valid number is required", "请输入有效数字");
      }
      for (const validation of config.validations ?? []) {
        if (!evaluateFormula(validation.expression, env)) {
          return { ok: false, error: validation.error };
        }
      }
      const rows = config.outputs.map((output) => {
        const number = evaluateFormula(output.expression, env);
        return {
          label: output.label,
          value: `${formatNumber(number, locale, output.digits ?? 6)}${output.suffix ? ` ${output.suffix}` : ""}`,
          mono: true
        };
      });
      return ok(rows, config.note ? { notice: config.note } : {});
    } catch (error) {
      return fail(
        error instanceof Error ? error.message : "Unable to calculate",
        error instanceof Error ? error.message : "无法计算"
      );
    }
  };
}
