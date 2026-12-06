import { useState, type FormEvent } from 'react';
import {
  Check,
  FolderKanban,
  FolderPlus,
  Hash,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { PromptCollection } from '../types/prompt';
import {
  COLLECTION_NAME_MAX_LEN,
  getCollectionPromptCount,
} from '../utils/collections';
import type { SuggestedTag } from '../utils/promptFilters';

interface CollectionTagBarProps {
  collections: PromptCollection[];
  validPromptIds: ReadonlySet<string>;
  activeCollectionId: string | null;
  onSelectCollection: (collectionId: string | null) => void;
  onCreateCollection: (name: string) => { ok: boolean; error?: string };
  onRenameCollection: (
    id: string,
    name: string
  ) => { ok: boolean; error?: string };
  onDeleteCollection: (id: string) => void;
  suggestedTags: SuggestedTag[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
}

export function CollectionTagBar({
  collections,
  validPromptIds,
  activeCollectionId,
  onSelectCollection,
  onCreateCollection,
  onRenameCollection,
  onDeleteCollection,
  suggestedTags,
  selectedTags,
  onToggleTag,
  onClearTags,
}: CollectionTagBarProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onCreateCollection(newName);
    if (!res.ok) {
      setFormError(res.error ?? 'Không thể tạo Collection.');
      return;
    }
    setNewName('');
    setFormError(null);
    setIsCreating(false);
  };

  const handleRenameSubmit = (e: FormEvent, id: string) => {
    e.preventDefault();
    const res = onRenameCollection(id, editingName);
    if (!res.ok) {
      setFormError(res.error ?? 'Không thể đổi tên Collection.');
      return;
    }
    setEditingId(null);
    setEditingName('');
    setFormError(null);
  };

  // Pin active selectedTags first, then top suggested tags without duplicates
  const pinnedActiveTags = selectedTags.filter(
    (tag) => !suggestedTags.some((s) => s.tag === tag)
  );

  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
      <div className="glass-panel space-y-3 rounded-2xl p-3.5">
        {/* Row 1: Custom Collections */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
              <FolderKanban className="h-3.5 w-3.5 text-amber-300" />
              <span>Collections</span>
            </span>

            <button
              type="button"
              onClick={() => onSelectCollection(null)}
              aria-pressed={activeCollectionId === null}
              className={`rounded-xl px-2.5 py-1 text-xs font-medium transition-all ${
                activeCollectionId === null
                  ? 'bg-amber-400/18 text-amber-200 ring-1 ring-amber-400/45'
                  : 'bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              Tất cả
            </button>

            {collections.map((col) => {
              const isActive = activeCollectionId === col.id;
              const isEditing = editingId === col.id;
              const isDeleting = confirmDeleteId === col.id;
              const count = getCollectionPromptCount(col, validPromptIds);

              if (isEditing) {
                return (
                  <form
                    key={col.id}
                    onSubmit={(e) => handleRenameSubmit(e, col.id)}
                    className="flex items-center gap-1 rounded-xl border border-amber-400/45 bg-[#070910] px-2 py-0.5"
                  >
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      maxLength={COLLECTION_NAME_MAX_LEN + 5}
                      autoFocus
                      aria-label="Đổi tên Collection"
                      className="w-32 bg-transparent text-xs text-[#F4F2EC] focus:outline-none sm:w-40"
                    />
                    <button
                      type="submit"
                      aria-label="Lưu tên Collection"
                      className="rounded p-0.5 text-emerald-300 hover:bg-emerald-400/15"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormError(null);
                      }}
                      aria-label="Hủy đổi tên"
                      className="rounded p-0.5 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </form>
                );
              }

              if (isDeleting) {
                return (
                  <div
                    key={col.id}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/45 bg-rose-500/12 px-2.5 py-1 text-xs text-rose-100"
                  >
                    <span>Xóa &ldquo;{col.name}&rdquo;?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteCollection(col.id);
                        setConfirmDeleteId(null);
                        setFormError(null);
                      }}
                      className="rounded bg-rose-500/30 px-1.5 py-0.5 text-[11px] font-semibold text-rose-100 hover:bg-rose-500/50"
                    >
                      Xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-slate-200 hover:bg-white/20"
                    >
                      Hủy
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={col.id}
                  className={`group inline-flex items-center gap-1 rounded-xl border px-2 py-1 text-xs transition-all ${
                    isActive
                      ? 'border-cyan-400/45 bg-cyan-400/14 text-cyan-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCollection(isActive ? null : col.id)
                    }
                    aria-pressed={isActive}
                    className="inline-flex items-center gap-1.5 font-medium focus:outline-none"
                  >
                    <span className="max-w-[140px] truncate">{col.name}</span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono-code text-[10px] tabular-nums">
                      {count}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(col.id);
                      setEditingName(col.name);
                      setConfirmDeleteId(null);
                      setFormError(null);
                    }}
                    title="Đổi tên Collection"
                    aria-label={`Đổi tên Collection ${col.name}`}
                    className="rounded p-0.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-amber-200"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDeleteId(col.id);
                      setEditingId(null);
                      setFormError(null);
                    }}
                    title="Xóa Collection"
                    aria-label={`Xóa Collection ${col.name}`}
                    className="rounded p-0.5 text-slate-400 transition-colors hover:bg-rose-500/20 hover:text-rose-200"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Inline Create Collection Trigger / Form */}
          <div className="shrink-0">
            {isCreating ? (
              <form
                onSubmit={handleCreateSubmit}
                className="flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-[#070910] px-2.5 py-1"
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  maxLength={COLLECTION_NAME_MAX_LEN + 5}
                  placeholder="Tên Collection mới..."
                  autoFocus
                  aria-label="Tên Collection mới"
                  className="w-40 bg-transparent text-xs text-[#F4F2EC] placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-amber-400/20 px-2 py-0.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-400/30"
                >
                  Tạo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setNewName('');
                    setFormError(null);
                  }}
                  aria-label="Hủy tạo Collection"
                  className="rounded p-0.5 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsCreating(true);
                  setFormError(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-amber-400/35 bg-amber-400/[0.07] px-3 py-1.5 text-xs font-medium text-amber-200 transition-all hover:border-amber-300/60 hover:bg-amber-400/15"
              >
                <FolderPlus className="h-3.5 w-3.5" />
                <span>Tạo Collection</span>
              </button>
            )}
          </div>
        </div>

        {formError && (
          <div className="flex items-center justify-between rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-200">
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError(null)}
              aria-label="Đóng lỗi"
              className="rounded p-0.5 hover:bg-white/10"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Row 2: Multi-Tag Filter (AND) */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-3">
          <span className="mr-1 inline-flex items-center gap-1 font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
            <Hash className="h-3.5 w-3.5 text-cyan-300" />
            <span>Tag (AND)</span>
          </span>

          {pinnedActiveTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onToggleTag(tag)}
              aria-pressed={true}
              className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/50 bg-cyan-400/18 px-2 py-1 font-mono-code text-[11px] text-cyan-100 transition-all hover:bg-cyan-400/25"
            >
              <span>#{tag}</span>
              <X className="h-3 w-3" />
            </button>
          ))}

          {suggestedTags.map(({ tag, count }) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onToggleTag(tag)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono-code text-[11px] transition-all ${
                  active
                    ? 'border-cyan-400/50 bg-cyan-400/18 text-cyan-100'
                    : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100'
                }`}
              >
                <span>#{tag}</span>
                <span className="text-[10px] opacity-65 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}

          {selectedTags.length > 0 && (
            <button
              type="button"
              onClick={onClearTags}
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition-colors hover:bg-amber-400/20"
            >
              <X className="h-3 w-3" />
              <span>Xóa tag ({selectedTags.length})</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
