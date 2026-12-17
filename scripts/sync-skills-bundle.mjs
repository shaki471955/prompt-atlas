import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, '.agents', 'skills');

const INDEX_OUTPUT = path.join(ROOT, 'src', 'data', 'skillsIndex.json');
const PUBLIC_BUNDLE_DIR = path.join(ROOT, 'public', 'skills-bundle');
const PUBLIC_SKILLS_JSON_DIR = path.join(PUBLIC_BUNDLE_DIR, 'skills');
const PUBLIC_ZIPS_DIR = path.join(PUBLIC_BUNDLE_DIR, 'zips');

const TEXT_EXTENSIONS = new Set([
  '.md', '.txt', '.py', '.js', '.ts', '.tsx', '.jsx', '.json',
  '.yaml', '.yml', '.sh', '.ps1', '.ini', '.toml', '.css', '.html',
  '.sql', '.csv', '.env', '.gitignore',
]);

function isTextFile(filename) {
  const ext = path.extname(filename).toLowerCase();
  return TEXT_EXTENSIONS.has(ext) || filename.toLowerCase() === 'license';
}

function walkFiles(dir, baseDir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name === '__pycache__' || entry.name.endsWith('.pyc') || entry.name.endsWith('.pyo')) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      const rawBuf = fs.readFileSync(fullPath);
      const sizeBytes = rawBuf.length;
      const textReadable = isTextFile(entry.name);
      let content = '';
      let lines = 0;
      if (textReadable) {
        const fullText = rawBuf.toString('utf8');
        lines = fullText.split(/\r?\n/).length;
        const PREVIEW_CAP = 120 * 1024;
        if (sizeBytes > 200 * 1024) {
          content =
            fullText.slice(0, PREVIEW_CAP) +
            `\n\n... [Tệp dữ liệu lớn (${(sizeBytes / 1024).toFixed(1)} KB, ${lines} dòng) — hiển thị 120 KB đầu tiên để mượt UI; tải gói .ZIP để lấy toàn bộ tệp nguyên bản]`;
        } else {
          content = fullText;
        }
      } else {
        content = `[Binary file: ${entry.name} — ${sizeBytes} bytes. Tải gói .ZIP để sử dụng tệp gốc.]`;
      }

      results.push({
        path: relPath,
        name: entry.name,
        sizeBytes,
        lines,
        isBinary: !textReadable,
        content,
        rawBuf,
      });
    }
  }

  return results.sort((a, b) => {
    const rank = (p) =>
      p === 'SKILL.md' ? 0 : p === 'SKILL.upstream.md' ? 1 : 2;
    const ra = rank(a.path);
    const rb = rank(b.path);
    if (ra !== rb) return ra - rb;
    return a.path.localeCompare(b.path);
  });
}

const FIXED_ZIP_DATE = new Date('2026-01-01T00:00:00.000Z');

function freezeZipDates(zip) {
  for (const entry of Object.values(zip.files)) {
    entry.date = FIXED_ZIP_DATE;
  }
}

async function main() {
  if (!fs.existsSync(SKILLS_DIR)) {
    throw new Error(`Skills directory not found: ${SKILLS_DIR}`);
  }

  fs.mkdirSync(path.dirname(INDEX_OUTPUT), { recursive: true });
  fs.mkdirSync(PUBLIC_SKILLS_JSON_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_ZIPS_DIR, { recursive: true });

  const skillDirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const indexSkills = {};
  let totalFiles = 0;
  let totalBytesAll = 0;

  const masterZip = new JSZip();
  const geminiRulesPath = path.join(ROOT, 'GEMINI.md');
  if (fs.existsSync(geminiRulesPath)) {
    masterZip.file('GEMINI.md', fs.readFileSync(geminiRulesPath), {
      date: FIXED_ZIP_DATE,
    });
  }
  const masterSkillsFolder = masterZip.folder('.agents/skills');

  for (const slug of skillDirs) {
    const dirPath = path.join(SKILLS_DIR, slug);
    const filesWithBuf = walkFiles(dirPath, dirPath);

    const folders = Array.from(
      new Set(
        filesWithBuf
          .map((f) => {
            const idx = f.path.lastIndexOf('/');
            return idx > -1 ? f.path.slice(0, idx) : '';
          })
          .filter(Boolean)
      )
    ).sort();

    const skillBytes = filesWithBuf.reduce((sum, f) => sum + f.sizeBytes, 0);
    totalFiles += filesWithBuf.length;
    totalBytesAll += skillBytes;

    // 1. Write individual skill ZIP archive (exact byte-for-byte deterministic files)
    const singleZip = new JSZip();
    const singleRoot = singleZip.folder(slug);
    const masterSkillDir = masterSkillsFolder?.folder(slug);

    for (const f of filesWithBuf) {
      singleRoot?.file(f.path, f.rawBuf, { date: FIXED_ZIP_DATE });
      masterSkillDir?.file(f.path, f.rawBuf, { date: FIXED_ZIP_DATE });
    }
    freezeZipDates(singleZip);

    const singleZipBuf = await singleZip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    });
    fs.writeFileSync(path.join(PUBLIC_ZIPS_DIR, `${slug}.zip`), singleZipBuf);

    // 2. Write lazy-loaded JSON for full interactive explorer
    const serializableFiles = filesWithBuf.map(({ rawBuf: _raw, ...rest }) => rest);
    const detailPayload = {
      slug,
      fileCount: serializableFiles.length,
      folderCount: folders.length,
      folders,
      totalBytes: skillBytes,
      zipBytes: singleZipBuf.length,
      zipUrl: `/skills-bundle/zips/${slug}.zip`,
      files: serializableFiles,
    };
    fs.writeFileSync(
      path.join(PUBLIC_SKILLS_JSON_DIR, `${slug}.json`),
      JSON.stringify(detailPayload),
      'utf8'
    );

    // 3. Lightweight index entry for fast initial UI load
    indexSkills[slug] = {
      slug,
      fileCount: serializableFiles.length,
      folderCount: folders.length,
      folders,
      totalBytes: skillBytes,
      zipBytes: singleZipBuf.length,
      zipUrl: `/skills-bundle/zips/${slug}.zip`,
      detailUrl: `/skills-bundle/skills/${slug}.json`,
      previewFiles: serializableFiles.slice(0, 6).map((f) => ({
        path: f.path,
        name: f.name,
        sizeBytes: f.sizeBytes,
        lines: f.lines,
      })),
    };
  }

  // Clean stale master zips before writing current one
  for (const fname of fs.readdirSync(PUBLIC_BUNDLE_DIR)) {
    if (fname.startsWith('promptatlas-all-') && fname.endsWith('.zip')) {
      fs.unlinkSync(path.join(PUBLIC_BUNDLE_DIR, fname));
    }
  }

  // Write install guide + master ZIP
  masterZip.file(
    'HUONG_DAN_CAI_DAT.md',
    [
      `# Hướng Dẫn Cài Đặt Trọn Bộ ${skillDirs.length} Skills (SkillHub Gốc + Việt Hóa)`,
      '',
      `Tổng cộng: ${skillDirs.length} skills · ${totalFiles} tệp thực tế (giữ nguyên 100% thư mục hooks/, references/, scripts/, agents/, data/, templates/ từ bản gốc SkillHub).`,
      '',
      '## Cách 1 — Cài cho 1 dự án (Workspace-specific)',
      'Giải nén toàn bộ tệp này thẳng vào thư mục gốc dự án của bạn (`GEMINI.md` và `.agents/skills/` nằm ở root).',
      '',
      '## Cách 2 — Cài toàn cục trên máy Windows (Global)',
      'Chép toàn bộ thư mục con trong `.agents/skills/*` vào:',
      '`C:\\Users\\<TenUser>\\.gemini\\config\\skills\\`',
    ].join('\n'),
    { date: FIXED_ZIP_DATE }
  );
  freezeZipDates(masterZip);

  const masterZipBuf = await masterZip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  const masterZipName = `promptatlas-all-${skillDirs.length}-skills-vi.zip`;
  fs.writeFileSync(path.join(PUBLIC_BUNDLE_DIR, masterZipName), masterZipBuf);

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    totalSkills: skillDirs.length,
    totalFiles,
    totalBytes: totalBytesAll,
    allZipBytes: masterZipBuf.length,
    allZipUrl: `/skills-bundle/${masterZipName}`,
    skills: indexSkills,
  };

  let indexChanged = true;
  if (fs.existsSync(INDEX_OUTPUT)) {
    try {
      const existing = JSON.parse(fs.readFileSync(INDEX_OUTPUT, 'utf8'));
      const stripTs = ({ generatedAt: _ts, ...rest }) => JSON.stringify(rest);
      if (stripTs(existing) === stripTs(indexPayload)) {
        indexChanged = false;
      }
    } catch {
      indexChanged = true;
    }
  }

  if (indexChanged) {
    fs.writeFileSync(INDEX_OUTPUT, JSON.stringify(indexPayload, null, 2), 'utf8');
  }

  // Remove old monolithic JSON if it still exists
  const legacyFile = path.join(ROOT, 'src', 'data', 'generatedSkillsFiles.json');
  if (fs.existsSync(legacyFile)) {
    fs.unlinkSync(legacyFile);
  }

  console.log(
    `[sync-skills] Synced ${skillDirs.length} skills (${totalFiles} files, ${(totalBytesAll / 1024).toFixed(1)} KB raw) -> public/skills-bundle/${indexChanged ? ' & src/data/skillsIndex.json' : ' (skillsIndex.json unchanged)'}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
