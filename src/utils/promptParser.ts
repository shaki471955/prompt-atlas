export interface PromptSegment {
  type: 'text' | 'variable';
  value: string;
}

const TOKEN_REGEX = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

/** Extracts unique {{variable}} keys in order of appearance */
export function extractVariableKeys(template: string): string[] {
  const keys: string[] = [];
  const seen = new Set<string>();
  let match: RegExpExecArray | null;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(template)) !== null) {
    const key = match[1];
    if (!seen.has(key)) {
      seen.add(key);
      keys.push(key);
    }
  }
  return keys;
}

/** Replaces {{variable}} placeholders with live user values */
export function compilePrompt(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(TOKEN_REGEX, (raw, key: string) => {
    if (!Object.prototype.hasOwnProperty.call(values, key)) {
      return raw;
    }
    const candidate = values[key];
    const val = typeof candidate === 'string' ? candidate.trim() : '';
    return val ? val : raw;
  });
}

/** Splits a prompt string into text and highlighted variable segments */
export function tokenizePrompt(template: string): PromptSegment[] {
  const segments: PromptSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(template)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: template.slice(lastIndex, match.index),
      });
    }
    segments.push({
      type: 'variable',
      value: match[1],
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < template.length) {
    segments.push({
      type: 'text',
      value: template.slice(lastIndex),
    });
  }

  return segments;
}

/** Rough token estimate for quick prompt budgeting */
export function estimateTokens(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;
  return Math.max(1, Math.round(clean.length / 3.6));
}
