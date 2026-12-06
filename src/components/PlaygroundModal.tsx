import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileCode2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import type { PromptItem } from '../types/prompt';
import {
  compilePrompt,
  estimateTokens,
  extractVariableKeys,
} from '../utils/promptParser';

interface PlaygroundModalProps {
  prompt: PromptItem;
  onClose: () => void;
  onCopied: (promptId: string) => void;
}

export function PlaygroundModal({
  prompt,
  onClose,
  onCopied,
}: PlaygroundModalProps) {
  const initialValues = useMemo(() => {
    const map = Object.create(null) as Record<string, string>;
    for (const v of prompt.variables) {
      map[v.key] = v.defaultValue;
    }
    for (const key of extractVariableKeys(prompt.content)) {
      if (!Object.prototype.hasOwnProperty.call(map, key)) {
        map[key] = '';
      }
    }
    return map;
  }, [prompt]);

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [copiedMode, setCopiedMode] = useState<'compiled' | 'raw' | null>(null);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const compiled = useMemo(
    () => compilePrompt(prompt.content, values),
    [prompt.content, values]
  );

  const tokenCount = useMemo(() => estimateTokens(compiled), [compiled]);

  const handleCopy = async (mode: 'compiled' | 'raw') => {
    const text = mode === 'compiled' ? compiled : prompt.content;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    onCopied(prompt.id);
    setCopiedMode(mode);
    window.setTimeout(() => setCopiedMode(null), 1800);
  };

  const variableList = useMemo(() => {
    const keys = extractVariableKeys(prompt.content);
    const metaByKey = new Map(prompt.variables.map((v) => [v.key, v]));
    return keys.map((key) => {
      const existing = metaByKey.get(key);
      return (
        existing ?? {
          key,
          label: key.replace(/_/g, ' '),
          placeholder: `Nhập giá trị cho ${key}...`,
          defaultValue: '',
        }
      );
    });
  }, [prompt]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/95"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-amber-200">
                {prompt.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-code text-[11px] text-slate-300">
                {prompt.model}
              </span>
              <span className="text-slate-400">
                bởi <strong className="text-slate-200">{prompt.author}</strong> ·{' '}
                {prompt.authorRole}
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-[#F4F2EC] sm:text-2xl">
              {prompt.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {prompt.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng playground"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Split */}
        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Left: Variable Inputs */}
          <div className="border-b border-white/[0.08] p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Biến số trực tiếp ({variableList.length})</span>
              </div>
              {variableList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setValues(initialValues)}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 transition-colors hover:text-amber-300"
                >
                  <RotateCcw className="h-3 w-3" />
                  Đặt lại mẫu
                </button>
              )}
            </div>

            {variableList.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
                Prompt này không có biến động <code className="font-mono-code text-amber-300">{'{{var}}'}</code> — bạn có thể sao chép và dùng ngay.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {variableList.map((v) => (
                  <div key={v.key}>
                    <label
                      htmlFor={`var-${v.key}`}
                      className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-200"
                    >
                      <span>{v.label}</span>
                      <code className="font-mono-code text-[10px] text-amber-300/90">
                        {`{{${v.key}}}`}
                      </code>
                    </label>
                    <textarea
                      id={`var-${v.key}`}
                      rows={2}
                      value={
                        Object.prototype.hasOwnProperty.call(values, v.key)
                          ? values[v.key]
                          : ''
                      }
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setValues((prev) => {
                          const next = Object.create(null) as Record<
                            string,
                            string
                          >;
                          Object.assign(next, prev);
                          next[v.key] = nextVal;
                          return next;
                        });
                      }}
                      placeholder={v.placeholder}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-3.5 text-[11.5px] leading-relaxed text-cyan-100/85">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Mẹo Vibe-Coding
              </div>
              Điền ngữ cảnh thật của dự án vào các ô biến bên trên — prompt hoàn chỉnh bên phải sẽ tự động cập nhật theo thời gian thực.
            </div>
          </div>

          {/* Right: Live Compiled Output */}
          <div className="flex flex-col p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>Prompt đã biên dịch</span>
              </div>
              <div className="flex items-center gap-3 font-mono-code text-[11px] text-slate-400">
                <span>{compiled.length.toLocaleString('vi-VN')} ký tự</span>
                <span className="text-cyan-300">~{tokenCount} tokens</span>
              </div>
            </div>

            <div className="mt-3 flex-1 overflow-y-auto rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
              {compiled}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy('raw')}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition-all hover:border-white/30 hover:bg-white/[0.08]"
              >
                {copiedMode === 'raw' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Đã chép bản gốc</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Chép Template gốc</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('compiled')}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.75)] transition-all hover:brightness-110"
              >
                {copiedMode === 'compiled' ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2.5]" />
                    <span>Đã chép Prompt hoàn chỉnh!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 stroke-[2.2]" />
                    <span>Sao chép Prompt hoàn chỉnh</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
