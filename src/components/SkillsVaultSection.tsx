import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  FolderTree,
  Loader2,
  PackageCheck,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import skillsIndexRaw from '../data/skillsIndex.json';
import type {
  PromptCategory,
  SkillCatalogItem,
  SkillDetailPayload,
  SkillFileEntry,
  SkillsIndexPayload,
} from '../types/prompt';
import { formatBytes, triggerFileUrlDownload } from '../utils/skillZip';
import { resolveAssetUrl } from '../utils/assetUrl';

const SKILLS_INDEX = skillsIndexRaw as SkillsIndexPayload;

interface SkillsVaultSectionProps {
  skills: SkillCatalogItem[];
  searchQuery: string;
  onNotify: (msg: string) => void;
  requestedSkillSlug?: string | null;
  onRequestedSkillHandled?: () => void;
}

interface GroupedFolder {
  folder: string;
  files: SkillFileEntry[];
}

function groupFilesByFolder(files: SkillFileEntry[]): GroupedFolder[] {
  const map = new Map<string, SkillFileEntry[]>();
  for (const file of files) {
    const slash = file.path.lastIndexOf('/');
    const folder = slash > -1 ? file.path.slice(0, slash) : '(root)';
    const list = map.get(folder) ?? [];
    list.push(file);
    map.set(folder, list);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => {
      if (a === '(root)') return -1;
      if (b === '(root)') return 1;
      return a.localeCompare(b);
    })
    .map(([folder, list]) => ({ folder, files: list }));
}

export function SkillsVaultSection({
  skills,
  searchQuery,
  onNotify,
  requestedSkillSlug,
  onRequestedSkillHandled,
}: SkillsVaultSectionProps) {
  const [activeDomain, setActiveDomain] = useState<'All' | PromptCategory>('All');
  const [inspectSkill, setInspectSkill] = useState<SkillCatalogItem | null>(null);
  const [inspectDetail, setInspectDetail] = useState<SkillDetailPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [selectedFilePath, setSelectedFilePath] = useState<string>('SKILL.md');
  const [treeFilter, setTreeFilter] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const detailCacheRef = useRef<Map<string, SkillDetailPayload>>(new Map());
  const latestRequestSlugRef = useRef<string | null>(null);

  const domains = useMemo(
    () => Array.from(new Set(skills.map((s) => s.domain))),
    [skills]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skills.filter((s) => {
      if (activeDomain !== 'All' && s.domain !== activeDomain) return false;
      if (!q) return true;
      const meta = SKILLS_INDEX.skills[s.slug];
      const folderMatch = meta?.folders.some((f) => f.toLowerCase().includes(q));
      return (
        s.nameVi.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.originHandle.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.domain.toLowerCase().includes(q) ||
        Boolean(folderMatch)
      );
    });
  }, [skills, activeDomain, searchQuery]);

  const filteredModalFiles = useMemo(() => {
    if (!inspectDetail) return [];
    const q = treeFilter.trim().toLowerCase();
    if (!q) return inspectDetail.files;
    return inspectDetail.files.filter((f) => f.path.toLowerCase().includes(q));
  }, [inspectDetail, treeFilter]);

  const groupedInspectFiles = useMemo(
    () => groupFilesByFolder(filteredModalFiles),
    [filteredModalFiles]
  );

  const activeFile: SkillFileEntry | null = useMemo(() => {
    if (!inspectDetail) return null;
    return (
      inspectDetail.files.find((f) => f.path === selectedFilePath) ??
      inspectDetail.files[0] ??
      null
    );
  }, [inspectDetail, selectedFilePath]);

  useEffect(() => {
    if (!inspectSkill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectSkill]);

  const openSkillExplorer = useCallback(
    async (skill: SkillCatalogItem, initialPath = 'SKILL.md') => {
      latestRequestSlugRef.current = skill.slug;
      setInspectSkill(skill);
      setSelectedFilePath(initialPath);
      setTreeFilter('');

      const cached = detailCacheRef.current.get(skill.slug);
      if (cached) {
        setInspectDetail(cached);
        setLoadingDetail(false);
        return;
      }

      const meta = SKILLS_INDEX.skills[skill.slug];
      if (!meta) return;

      setInspectDetail(null);
      setLoadingDetail(true);
      try {
        const res = await fetch(resolveAssetUrl(meta.detailUrl));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as SkillDetailPayload;
        detailCacheRef.current.set(skill.slug, data);
        if (latestRequestSlugRef.current === skill.slug) {
          setInspectDetail(data);
        }
      } catch {
        if (latestRequestSlugRef.current === skill.slug) {
          onNotify(`Không tải được cây tệp của ${skill.slug}`);
        }
      } finally {
        if (latestRequestSlugRef.current === skill.slug) {
          setLoadingDetail(false);
        }
      }
    },
    [onNotify]
  );

  // Q2 / F-06 / ENG-F03: Allow Command Palette to open Skill Explorer directly
  useEffect(() => {
    if (!requestedSkillSlug) return;
    const targetSkill = skills.find((s) => s.slug === requestedSkillSlug);
    if (targetSkill) {
      void openSkillExplorer(targetSkill, 'SKILL.md');
    }
    onRequestedSkillHandled?.();
  }, [requestedSkillSlug, skills, openSkillExplorer, onRequestedSkillHandled]);

  const copyText = async (text: string, id: string, label: string) => {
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
    setCopiedId(id);
    onNotify(label);
    window.setTimeout(
      () => setCopiedId((curr) => (curr === id ? null : curr)),
      1800
    );
  };

  const handleDownloadOne = (skill: SkillCatalogItem) => {
    const meta = SKILLS_INDEX.skills[skill.slug];
    if (!meta) return;
    triggerFileUrlDownload(resolveAssetUrl(meta.zipUrl), `${skill.slug}.zip`);
    onNotify(
      `Đang tải ${skill.slug}.zip (${meta.fileCount} tệp · ${formatBytes(meta.zipBytes)})`
    );
  };

  const handleDownloadAll = () => {
    triggerFileUrlDownload(
      resolveAssetUrl(SKILLS_INDEX.allZipUrl),
      `promptatlas-all-${SKILLS_INDEX.totalSkills}-skills-vi.zip`
    );
    onNotify(
      `Đang tải trọn bộ ${SKILLS_INDEX.totalSkills} skills (${SKILLS_INDEX.totalFiles} tệp · ${formatBytes(SKILLS_INDEX.allZipBytes)})`
    );
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Intro & Download All Banner */}
      <div className="glass-panel mb-6 rounded-2xl p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-cyan-200">
                <Cpu className="h-3.5 w-3.5" />
                Gói gốc SkillHub + SKILL.md Việt Hóa
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-emerald-300">
                <PackageCheck className="h-3.5 w-3.5" />
                {SKILLS_INDEX.totalSkills} Skills · {SKILLS_INDEX.totalFiles} Tệp thật ·{' '}
                {formatBytes(SKILLS_INDEX.totalBytes)}
              </span>
              <a
                href="https://skillhub.cn/skills?sortBy=score"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-amber-300 transition-colors hover:text-amber-200"
              >
                <span>SkillHub.cn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <h2 className="mt-2.5 font-display text-xl font-bold text-[#F4F2EC]">
              Kho SkillHub Đầy Đủ Nguyên Bản — Duyệt Trọn {SKILLS_INDEX.totalFiles} Tệp &amp; Tải Full .ZIP
            </h2>
            <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-400">
              Giữ nguyên 100% số tệp, thư mục{' '}
              <code className="font-mono-code text-cyan-300">hooks/</code>,{' '}
              <code className="font-mono-code text-amber-300">references/</code>,{' '}
              <code className="font-mono-code text-emerald-300">scripts/</code>,{' '}
              <code className="font-mono-code text-slate-300">agents/</code> từ bản tải chính
              thức của SkillHub, kèm <code className="font-mono-code text-amber-200">SKILL.md</code>{' '}
              Việt hóa và bản gốc <code className="font-mono-code text-slate-300">SKILL.upstream.md</code>.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadAll}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-xs font-bold text-slate-950 shadow-[0_12px_32px_-8px_rgba(245,158,11,0.75)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-4 w-4 stroke-[2.5]" />
            <span>
              Tải Full {SKILLS_INDEX.totalSkills} Skills ({SKILLS_INDEX.totalFiles} tệp ·{' '}
              {formatBytes(SKILLS_INDEX.allZipBytes)})
            </span>
          </button>
        </div>

        {/* Domain Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            onClick={() => setActiveDomain('All')}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
              activeDomain === 'All'
                ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/45'
                : 'bg-white/[0.03] text-slate-400 hover:text-white'
            }`}
          >
            Tất cả ({skills.length})
          </button>
          {domains.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setActiveDomain(d)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                activeDomain === d
                  ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/45'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((skill) => {
          const meta = SKILLS_INDEX.skills[skill.slug];
          const previewFiles = meta?.previewFiles ?? [];
          const folders = meta?.folders ?? [];

          return (
            <motion.article
              key={skill.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              onPointerMove={handlePointerMove}
              className="specular-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-medium ${
                        skill.source === 'SkillHub.cn'
                          ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                          : 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200'
                      }`}
                    >
                      {skill.source}
                    </span>
                    {skill.originUrl && (
                      <a
                        href={skill.originUrl}
                        target="_blank"
                        rel="noreferrer"
                        title={`Mở trang gốc trên SkillHub: ${skill.originHandle}`}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-code text-[10px] text-slate-300 transition-colors hover:border-amber-400/45 hover:text-amber-200"
                      >
                        <span>Bản gốc</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] text-slate-300">
                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5">
                      {skill.downloads}
                    </span>
                    <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-emerald-300">
                      ★ {skill.aiScore}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#F4F2EC]">
                  {skill.nameVi}
                </h3>

                <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono-code text-[11px] text-slate-400">
                  <span className="text-cyan-300">{skill.slug}</span>
                  <span>·</span>
                  {skill.originUrl ? (
                    <a
                      href={skill.originUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 truncate transition-colors hover:text-amber-200"
                    >
                      <span className="truncate">{skill.originHandle}</span>
                    </a>
                  ) : (
                    <span className="truncate">{skill.originHandle}</span>
                  )}
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                  {skill.summary}
                </p>

                {/* Live Mini File Tree Preview right on the Card */}
                <div className="mt-3.5 rounded-xl border border-white/[0.08] bg-[#06070B]/85 p-3">
                  <div className="mb-2 flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono-code text-[10px]">
                    <span className="flex items-center gap-1.5 text-amber-200">
                      <FolderTree className="h-3.5 w-3.5" />
                      <strong>{meta?.fileCount ?? 1} tệp</strong> · {folders.length} thư mục
                    </span>
                    <span className="text-slate-400">
                      ZIP {formatBytes(meta?.zipBytes ?? 0)}
                    </span>
                  </div>

                  {/* Folder Badges */}
                  {folders.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1">
                      {folders.slice(0, 4).map((folder) => (
                        <span
                          key={folder}
                          className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-1.5 py-0.5 font-mono-code text-[10px] text-cyan-200/90"
                        >
                          <Folder className="h-2.5 w-2.5 text-amber-300" />
                          {folder}/
                        </span>
                      ))}
                      {folders.length > 4 && (
                        <span className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono-code text-[10px] text-slate-400">
                          +{folders.length - 4} dir
                        </span>
                      )}
                    </div>
                  )}

                  <div className="space-y-1 font-mono-code text-[11px]">
                    {previewFiles.slice(0, 4).map((file) => {
                      const isCode =
                        file.name.endsWith('.py') ||
                        file.name.endsWith('.js') ||
                        file.name.endsWith('.json');
                      return (
                        <button
                          key={file.path}
                          type="button"
                          onClick={() => openSkillExplorer(skill, file.path)}
                          className="flex w-full items-center justify-between rounded-md px-1.5 py-1 text-left text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-amber-200"
                        >
                          <span className="flex min-w-0 items-center gap-1.5 truncate">
                            {isCode ? (
                              <FileCode2 className="h-3 w-3 shrink-0 text-emerald-400" />
                            ) : (
                              <FileText className="h-3 w-3 shrink-0 text-cyan-300" />
                            )}
                            <span className="truncate">{file.path}</span>
                          </span>
                          <span className="ml-2 shrink-0 text-[10px] text-slate-500">
                            {formatBytes(file.sizeBytes)}
                          </span>
                        </button>
                      );
                    })}
                    {(meta?.fileCount ?? 0) > 4 && (
                      <button
                        type="button"
                        onClick={() => openSkillExplorer(skill, 'SKILL.md')}
                        className="mt-1 flex w-full items-center justify-center gap-1 rounded-md bg-amber-400/10 py-1.5 text-[10.5px] font-semibold text-amber-200 transition-colors hover:bg-amber-400/20"
                      >
                        <span>
                          Xem trọn bộ {(meta?.fileCount ?? 0)} tệp trong Explorer
                        </span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.07] pt-3.5">
                <button
                  type="button"
                  onClick={() => openSkillExplorer(skill, 'SKILL.md')}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-400/10 px-2.5 py-2 text-xs font-semibold text-amber-200 transition-all hover:border-amber-300/60 hover:bg-amber-400/20"
                >
                  <FolderTree className="h-3.5 w-3.5" />
                  <span>Cây tệp ({meta?.fileCount ?? 1})</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadOne(skill)}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-400/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>.ZIP</span>
                </button>

                <button
                  type="button"
                  title="Chép câu lệnh gọi skill"
                  onClick={() =>
                    copyText(
                      skill.activationExample,
                      `act-${skill.slug}`,
                      `Đã chép lệnh gọi skill ${skill.slug}`
                    )
                  }
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-white/25 hover:text-white"
                >
                  {copiedId === `act-${skill.slug}` ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Full Interactive Skill File Tree Explorer Modal (Lazy-loaded, supports 100+ files cleanly) */}
      <AnimatePresence>
        {inspectSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectSkill(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Chi tiết Skill: ${inspectSkill.nameVi}`}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#090C14]/95"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                    <span className="rounded-md border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-amber-200">
                      {inspectSkill.slug}/
                    </span>
                    <span className="text-slate-400">
                      {inspectSkill.originHandle}
                    </span>
                    {SKILLS_INDEX.skills[inspectSkill.slug] && (
                      <span className="text-cyan-300">
                        {SKILLS_INDEX.skills[inspectSkill.slug].fileCount} tệp ·{' '}
                        {formatBytes(
                          SKILLS_INDEX.skills[inspectSkill.slug].totalBytes
                        )}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F4F2EC] sm:text-xl">
                    {inspectSkill.nameVi}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {inspectSkill.originUrl && (
                    <a
                      href={inspectSkill.originUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/45 hover:text-amber-200"
                    >
                      <span>Trang gốc SkillHub</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDownloadOne(inspectSkill)}
                    className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.7)] transition-all hover:brightness-110"
                  >
                    <Download className="h-3.5 w-3.5 stroke-[2.5]" />
                    <span>
                      Tải Full {inspectSkill.slug}.zip (
                      {formatBytes(
                        SKILLS_INDEX.skills[inspectSkill.slug]?.zipBytes ?? 0
                      )}
                      )
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspectSkill(null)}
                    aria-label="Đóng trình xem skill"
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Activation Hint Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-cyan-400/[0.04] px-6 py-2.5 text-xs">
                <div className="flex min-w-0 items-center gap-2 text-cyan-100">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  <span className="truncate font-mono-code text-[11px]">
                    &ldquo;{inspectSkill.activationExample}&rdquo;
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      inspectSkill.activationExample,
                      'modal-act',
                      'Đã chép câu lệnh kích hoạt skill'
                    )
                  }
                  className="shrink-0 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-400/20"
                >
                  {copiedId === 'modal-act' ? 'Đã chép!' : 'Chép lệnh gọi'}
                </button>
              </div>

              {/* Explorer Split Body */}
              {loadingDetail || !inspectDetail ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 text-slate-400">
                  <Loader2 className="h-7 w-7 animate-spin text-amber-300" />
                  <p className="font-mono-code text-xs">
                    Đang tải toàn bộ cây thư mục &amp; mã nguồn...
                  </p>
                </div>
              ) : (
                <div className="grid min-h-0 flex-1 overflow-hidden lg:grid-cols-12">
                  {/* Left: Folder Tree Sidebar with File Filter */}
                  <aside className="flex min-h-0 flex-col border-b border-white/[0.08] bg-[#06080F]/90 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div className="border-b border-white/[0.07] p-3">
                      <div className="mb-2 flex items-center justify-between font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <FolderOpen className="h-3.5 w-3.5 text-amber-300" />
                          <span>
                            {filteredModalFiles.length}/{inspectDetail.fileCount} tệp
                          </span>
                        </span>
                        <span className="text-[10px] text-cyan-300">
                          {inspectDetail.folderCount} thư mục
                        </span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                        <Search className="h-3.5 w-3.5 text-slate-500" />
                        <input
                          type="text"
                          value={treeFilter}
                          onChange={(e) => setTreeFilter(e.target.value)}
                          placeholder="Lọc tệp trong skill (vd: hooks, .py, routing)..."
                          className="w-full bg-transparent font-mono-code text-[11px] text-slate-200 placeholder:text-slate-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto p-3 font-mono-code text-xs">
                      {groupedInspectFiles.map((group) => (
                        <div key={group.folder}>
                          {group.folder !== '(root)' && (
                            <div className="mb-1 flex items-center justify-between px-2 py-1 text-[11px] font-semibold text-amber-300/90">
                              <span className="flex min-w-0 items-center gap-1.5 truncate">
                                <Folder className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate">{group.folder}/</span>
                              </span>
                              <span className="ml-2 shrink-0 text-[10px] text-slate-500">
                                {group.files.length}
                              </span>
                            </div>
                          )}
                          <div
                            className={
                              group.folder !== '(root)'
                                ? 'ml-2.5 space-y-0.5 border-l border-white/10 pl-2'
                                : 'space-y-0.5'
                            }
                          >
                            {group.files.map((file) => {
                              const selected = activeFile?.path === file.path;
                              const isCode =
                                file.name.endsWith('.py') ||
                                file.name.endsWith('.js') ||
                                file.name.endsWith('.json') ||
                                file.name.endsWith('.yaml');
                              return (
                                <button
                                  key={file.path}
                                  type="button"
                                  onClick={() => setSelectedFilePath(file.path)}
                                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition-all ${
                                    selected
                                      ? 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/40'
                                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                                  }`}
                                >
                                  <span className="flex min-w-0 items-center gap-1.5 truncate">
                                    {isCode ? (
                                      <FileCode2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                    ) : (
                                      <FileText className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                                    )}
                                    <span className="truncate">{file.name}</span>
                                  </span>
                                  <span className="ml-2 shrink-0 text-[10px] text-slate-500">
                                    {file.lines > 0
                                      ? `${file.lines}L`
                                      : formatBytes(file.sizeBytes)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </aside>

                  {/* Right: Active File Content Viewer */}
                  <div className="flex min-h-0 flex-col overflow-hidden lg:col-span-8">
                    {activeFile && (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-5 py-3">
                          <div className="flex min-w-0 items-center gap-2 font-mono-code text-xs text-slate-200">
                            <span className="truncate text-amber-300">
                              {inspectSkill.slug}/{activeFile.path}
                            </span>
                            <span className="text-slate-500">·</span>
                            <span className="shrink-0 text-[11px] text-slate-400">
                              {activeFile.lines} dòng ·{' '}
                              {formatBytes(activeFile.sizeBytes)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                activeFile.content,
                                `file-${activeFile.path}`,
                                `Đã chép nội dung tệp ${activeFile.name}`
                              )
                            }
                            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.1]"
                          >
                            {copiedId === `file-${activeFile.path}` ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-emerald-300">Đã chép tệp</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Sao chép tệp này</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex-1 overflow-auto bg-[#05060A] p-5">
                          <pre className="whitespace-pre-wrap break-words font-mono-code text-xs leading-relaxed text-slate-200">
                            {activeFile.content}
                          </pre>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
