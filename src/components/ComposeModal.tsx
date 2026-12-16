import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles, X } from 'lucide-react';
import type {
  PromptCategory,
  PromptItem,
  TargetModel,
} from '../types/prompt';
import { extractVariableKeys } from '../utils/promptParser';
import { evaluatePromptQuality } from '../utils/promptQuality';

interface ComposeModalProps {
  onClose: () => void;
  onPublish: (prompt: PromptItem) => void;
}

const CATEGORIES: PromptCategory[] = [
  'Engineering',
  'Graphics & 3D',
  'Game & 3D Art',
  'Product & Business',
  'Writing & Content',
  'Research & Data',
  'AI Agents & Automation',
  'Office & Slides',
  'Learning & Career',
];

const MODELS: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

export function ComposeModal({ onClose, onPublish }: ComposeModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState<PromptCategory>('Graphics & 3D');
  const [model, setModel] = useState<TargetModel>('Universal');
  const [difficulty, setDifficulty] = useState<'Starter' | 'Pro' | 'Studio'>('Pro');
  const [author, setAuthor] = useState('');
  const [tagsRaw, setTagsRaw] = useState('vibe-code, studio');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const detectedVars = useMemo(() => extractVariableKeys(content), [content]);

  const qualityReport = useMemo(() => {
    const draft: PromptItem = {
      id: 'draft-preview',
      title: title.trim() || 'Draft',
      summary: summary.trim() || 'Draft',
      category,
      model,
      difficulty,
      author: author.trim() || 'Author',
      authorRole: 'Contributor',
      tags: ['draft'],
      framework: content.trim() ? 'Custom Studio Draft' : undefined,
      content,
      variables: detectedVars.map((key) => ({
        key,
        label: key.replace(/_/g, ' '),
        placeholder: `Nhập ${key}...`,
        defaultValue: 'Mẫu',
      })),
      votes: 1,
      copies: 0,
      createdAt: '2026-12-15',
    };
    return evaluatePromptQuality(draft);
  }, [title, summary, category, model, difficulty, author, content, detectedVars]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) {
      setError('Vui lòng nhập đầy đủ tiêu đề, mô tả ngắn và nội dung prompt.');
      return;
    }

    const tags = Array.from(
      new Set(
        tagsRaw
          .split(',')
          .map((t) => t.trim().toLowerCase().replace(/^#+/, '').trim())
          .filter(Boolean)
      )
    ).slice(0, 6);

    const newPrompt: PromptItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      category,
      model,
      difficulty,
      author: author.trim() || 'Builder Ẩn danh',
      authorRole: 'Community Contributor',
      tags: tags.length > 0 ? tags : ['custom'],
      content: content.trim(),
      variables: detectedVars.map((key) => ({
        key,
        label: key.replace(/_/g, ' '),
        placeholder: `Nhập ${key}...`,
        defaultValue: '',
      })),
      votes: 1,
      copies: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onPublish(newPrompt);
    onClose();
  };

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
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/95"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#F4F2EC]">
                Đăng Prompt Mới lên PromptAtlas
              </h2>
              <p className="text-[11px] text-slate-400">
                Dùng cú pháp{' '}
                <code className="font-mono-code text-amber-300">
                  {'{{ten_bien}}'}
                </code>{' '}
                để tự động tạo ô điền biến trên Playground.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng trình tạo prompt"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 overflow-y-auto px-6 py-5"
        >
          {error && (
            <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-200">
              Tiêu đề Prompt *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Thiết kế hệ thống Animation Spring cho Landing Page"
              className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-200">
              Mô tả ngắn *
            </label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Tóm tắt 1 câu về giá trị và đầu ra của prompt này..."
              className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-200">
                Danh mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PromptCategory)}
                className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3 py-2.5 text-xs text-[#F4F2EC] focus:border-amber-400/50 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-200">
                Mô hình tối ưu
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value as TargetModel)}
                className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3 py-2.5 text-xs text-[#F4F2EC] focus:border-amber-400/50 focus:outline-none"
              >
                {MODELS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-200">
                Mức độ
              </label>
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as 'Starter' | 'Pro' | 'Studio')
                }
                className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3 py-2.5 text-xs text-[#F4F2EC] focus:border-amber-400/50 focus:outline-none"
              >
                <option value="Starter">Starter</option>
                <option value="Pro">Pro</option>
                <option value="Studio">Studio</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-200">
                Tên tác giả
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="VD: Minh Anh"
                className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2 text-xs text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-200">
                Thẻ (phân tách bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="react, webgl, design"
                className="w-full rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2 text-xs text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-200">
                Nội dung Prompt *
              </label>
              <span className="font-mono-code text-[10px] text-slate-400">
                {detectedVars.length} biến được nhận diện
              </span>
            </div>
            <textarea
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`Bạn là chuyên gia về {{linh_vuc}}.\nHãy xây dựng {{muc_tieu}} với ràng buộc {{rang_buoc}}...`}
              className="w-full rounded-xl border border-white/10 bg-[#06070C] p-3.5 font-mono-code text-xs leading-relaxed text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
            />
            {detectedVars.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {detectedVars.map((v) => (
                  <span
                    key={v}
                    className="rounded-md border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono-code text-[10px] text-amber-200"
                  >
                    {`{{${v}}}`}
                  </span>
                ))}
              </div>
            )}

            {/* Live Quality Audit Meter */}
            <div className="mt-3 rounded-xl border border-white/10 bg-[#070911]/90 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-300">
                  Quality Audit Trực Tiếp
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[11px] font-semibold tabular-nums ${
                    qualityReport.grade === 'S'
                      ? 'border-amber-400/45 bg-amber-400/15 text-amber-200'
                      : qualityReport.grade === 'A'
                        ? 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200'
                        : 'border-white/15 bg-white/[0.06] text-slate-200'
                  }`}
                >
                  {qualityReport.totalScore}/100 · Hạng {qualityReport.grade}
                </span>
              </div>
              {qualityReport.improvements.length > 0 && (
                <ul className="mt-2 space-y-1 text-[11px] text-slate-400">
                  {qualityReport.improvements.slice(0, 2).map((tip) => (
                    <li key={tip} className="truncate">
                      • {tip}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.75)] transition-all hover:brightness-110"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              <span>Xuất bản lên thư viện</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
