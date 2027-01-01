export interface KeyInfo {
  key: string;
  keyCode: number;
  code: string;
  location: number;
  modifiers: string[];
}

export function describeKeyEvent(event: KeyboardEvent): KeyInfo {
  const modifiers: string[] = [];
  if (event.metaKey) modifiers.push("Meta");
  if (event.shiftKey) modifiers.push("Shift");
  if (event.ctrlKey) modifiers.push("Ctrl");
  if (event.altKey) modifiers.push("Alt");
  return {
    key: event.key,
    keyCode: event.keyCode,
    code: event.code,
    location: event.location,
    modifiers
  };
}
