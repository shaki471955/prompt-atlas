const UNSAFE_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
]);

export function isSafeJsonKey(key: string): boolean {
  return key.length > 0 && !UNSAFE_KEYS.has(key);
}

export function extractJsonCandidates(rawText: string): string[] {
  const candidates: string[] = [];
  const trimmed = rawText.trim();
  if (!trimmed) return candidates;

  // 1. Prefer markdown fenced blocks (```json ... ``` or ``` ... ```)
  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
  let fenceMatch: RegExpExecArray | null;
  while ((fenceMatch = fenceRegex.exec(trimmed)) !== null) {
    const inner = fenceMatch[1]?.trim();
    if (inner) {
      candidates.push(inner);
    }
  }

  // 2. Scan balanced { ... } objects across prose
  let depth = 0;
  let startIndex = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === '{') {
      if (depth === 0) {
        startIndex = i;
      }
      depth += 1;
    } else if (ch === '}' && depth > 0) {
      depth -= 1;
      if (depth === 0 && startIndex !== -1) {
        candidates.push(trimmed.slice(startIndex, i + 1));
        startIndex = -1;
      }
    }
  }

  if (candidates.length === 0 && trimmed.startsWith('{')) {
    candidates.push(trimmed);
  }

  return candidates;
}

export function tryParseJsonRecord(
  candidateText: string
): Record<string, unknown> | null {
  const attempts = [
    candidateText.trim(),
    candidateText
      .trim()
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/,\s*([}\]])/g, '$1'),
  ];

  for (const attempt of attempts) {
    if (!attempt) continue;
    try {
      const parsed: unknown = JSON.parse(attempt);
      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        const clean = Object.create(null) as Record<string, unknown>;
        for (const [k, v] of Object.entries(
          parsed as Record<string, unknown>
        )) {
          if (isSafeJsonKey(k)) {
            clean[k] = v;
          }
        }
        return clean;
      }
    } catch {
      // Try next tolerant normalization
    }
  }

  return null;
}

export function extractParsedJsonRecords(
  rawText: string
): Record<string, unknown>[] {
  const results: Record<string, unknown>[] = [];
  for (const candidate of extractJsonCandidates(rawText)) {
    const parsed = tryParseJsonRecord(candidate);
    if (parsed) {
      results.push(parsed);
    }
  }
  return results;
}

function sanitizeJsonValue(value: unknown, depth = 0): unknown {
  if (depth > 8 || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeJsonValue(item, depth + 1));
  }
  const clean = Object.create(null) as Record<string, unknown>;
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (isSafeJsonKey(k)) {
      clean[k] = sanitizeJsonValue(v, depth + 1);
    }
  }
  return clean;
}

export function extractJsonArrayCandidates(rawText: string): string[] {
  const candidates: string[] = [];
  const trimmed = rawText.trim();
  if (!trimmed) return candidates;

  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
  let fenceMatch: RegExpExecArray | null;
  while ((fenceMatch = fenceRegex.exec(trimmed)) !== null) {
    const inner = fenceMatch[1]?.trim();
    if (inner && inner.startsWith('[')) {
      candidates.push(inner);
    }
  }

  let depth = 0;
  let startIndex = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === '[') {
      if (depth === 0) {
        startIndex = i;
      }
      depth += 1;
    } else if (ch === ']' && depth > 0) {
      depth -= 1;
      if (depth === 0 && startIndex !== -1) {
        candidates.push(trimmed.slice(startIndex, i + 1));
        startIndex = -1;
      }
    }
  }

  if (candidates.length === 0 && trimmed.startsWith('[')) {
    candidates.push(trimmed);
  }

  return candidates;
}

export function tryParseJsonArray(candidateText: string): unknown[] | null {
  const attempts = [
    candidateText.trim(),
    candidateText
      .trim()
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/,\s*([}\]])/g, '$1'),
  ];

  for (const attempt of attempts) {
    if (!attempt) continue;
    try {
      const parsed: unknown = JSON.parse(attempt);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => sanitizeJsonValue(item));
      }
    } catch {
      // Try next tolerant normalization
    }
  }

  return null;
}

export function extractParsedJsonArrays(rawText: string): unknown[][] {
  const results: unknown[][] = [];
  for (const candidate of extractJsonArrayCandidates(rawText)) {
    const parsed = tryParseJsonArray(candidate);
    if (parsed) {
      results.push(parsed);
    }
  }
  return results;
}
