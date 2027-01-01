export const REGEX_MEMO = `# Regular expression cheat sheet

## Character classes

| Pattern | Meaning |
| --- | --- |
| \`.\` | Any character except a line terminator |
| \`\\d\` / \`\\D\` | Digit / non-digit |
| \`\\w\` / \`\\W\` | Word character / non-word character |
| \`\\s\` / \`\\S\` | Whitespace / non-whitespace |
| \`[abc]\` | Any character in the set |
| \`[^abc]\` | Any character not in the set |

## Quantifiers

| Pattern | Meaning |
| --- | --- |
| \`*\` | Zero or more |
| \`+\` | One or more |
| \`?\` | Zero or one |
| \`{n}\` | Exactly n times |
| \`{n,}\` | At least n times |
| \`{n,m}\` | Between n and m times |

## Groups and references

| Pattern | Meaning |
| --- | --- |
| \`(abc)\` | Capturing group |
| \`(?:abc)\` | Non-capturing group |
| \`(?<name>abc)\` | Named capturing group |
| \`(?=abc)\` | Positive lookahead |
| \`(?!abc)\` | Negative lookahead |
| \`(?<=abc)\` | Positive lookbehind |
| \`(?<!abc)\` | Negative lookbehind |
| \`\\1\` | Backreference to capture group 1 |

## Anchors

| Pattern | Meaning |
| --- | --- |
| \`^\` | Start of input or line |
| \`$\` | End of input or line |
| \`\\b\` | Word boundary |
| \`\\B\` | Non-word boundary |
`;
