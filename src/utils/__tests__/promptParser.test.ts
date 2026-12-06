import { describe, it, expect } from 'vitest';
import {
  compilePrompt,
  estimateTokens,
  extractVariableKeys,
  tokenizePrompt,
} from '../promptParser';

describe('promptParser', () => {
  describe('extractVariableKeys (TC-PRS-01)', () => {
    it('extracts unique variable keys in order of first appearance', () => {
      const tpl =
        'Build {{stack}} for {{target_user}} using {{stack}} and {{  metric_1  }}.';
      expect(extractVariableKeys(tpl)).toEqual([
        'stack',
        'target_user',
        'metric_1',
      ]);
    });

    it('returns empty array when no valid placeholders exist', () => {
      expect(extractVariableKeys('')).toEqual([]);
      expect(extractVariableKeys('Plain text without variables')).toEqual([]);
    });

    it('ignores invalid syntax such as {{}}, {{ }}, {{a-b}}, and {var}', () => {
      const tpl = 'Invalid: {{}} {{ }} {{a-b}} {single} {{valid_key}}';
      expect(extractVariableKeys(tpl)).toEqual(['valid_key']);
    });
  });

  describe('compilePrompt (TC-PRS-02)', () => {
    it('replaces provided variables and trims surrounding whitespace', () => {
      const tpl = 'Hello {{ name }}, welcome to {{ product }}!';
      expect(
        compilePrompt(tpl, { name: '  Minh  ', product: 'PromptAtlas' })
      ).toBe('Hello Minh, welcome to PromptAtlas!');
    });

    it('keeps original placeholder when value is missing, empty, or whitespace-only', () => {
      const tpl = 'A={{a}}, B={{ b }}, C={{c}}';
      expect(compilePrompt(tpl, { a: '', b: '   ' })).toBe(
        'A={{a}}, B={{ b }}, C={{c}}'
      );
    });

    it('preserves special replacement tokens like $100 and $& safely', () => {
      const tpl = 'Budget: {{budget}}, Phrase: {{phrase}}';
      expect(
        compilePrompt(tpl, { budget: '$100', phrase: '$& and $$' })
      ).toBe('Budget: $100, Phrase: $& and $$');
    });
  });

  describe('compilePrompt prototype-key safety (TC-PRS-05 / QA-F05)', () => {
    it('does not throw TypeError for Object.prototype property names when values is {}', () => {
      const tpl =
        'Inspect {{constructor}}, {{toString}}, {{valueOf}}, and {{__proto__}}.';
      expect(() => compilePrompt(tpl, {})).not.toThrow();
      expect(compilePrompt(tpl, {})).toBe(
        'Inspect {{constructor}}, {{toString}}, {{valueOf}}, and {{__proto__}}.'
      );
    });

    it('supports own-property values on null-prototype records including __proto__ and constructor', () => {
      const safeValues = Object.create(null) as Record<string, string>;
      safeValues['constructor'] = 'MyClass';
      safeValues['toString'] = 'custom-str';
      safeValues['__proto__'] = 'proto-val';
      const tpl = '{{constructor}} | {{toString}} | {{__proto__}}';
      expect(compilePrompt(tpl, safeValues)).toBe(
        'MyClass | custom-str | proto-val'
      );
    });
  });

  describe('tokenizePrompt (TC-PRS-03)', () => {
    it('splits text and variable tokens accurately', () => {
      expect(tokenizePrompt('Start {{a}} middle {{ b }} end')).toEqual([
        { type: 'text', value: 'Start ' },
        { type: 'variable', value: 'a' },
        { type: 'text', value: ' middle ' },
        { type: 'variable', value: 'b' },
        { type: 'text', value: ' end' },
      ]);
    });

    it('handles variable-only, text-only, and empty templates', () => {
      expect(tokenizePrompt('{{only_var}}')).toEqual([
        { type: 'variable', value: 'only_var' },
      ]);
      expect(tokenizePrompt('just text')).toEqual([
        { type: 'text', value: 'just text' },
      ]);
      expect(tokenizePrompt('')).toEqual([]);
    });
  });

  describe('estimateTokens (TC-PRS-04)', () => {
    it('returns 0 for empty or whitespace-only text', () => {
      expect(estimateTokens('')).toBe(0);
      expect(estimateTokens('   \n\t  ')).toBe(0);
    });

    it('returns at least 1 for short non-empty text and scales with length', () => {
      expect(estimateTokens('a')).toBe(1);
      const text = 'x'.repeat(360);
      expect(estimateTokens(text)).toBe(Math.round(360 / 3.6));
    });
  });
});
