# PromptAtlas Studio (`v4.0`)

Thư viện **680 Master Prompt & Prompt Template** đạt **100% Grade S (`680/680`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`), tối ưu đặc biệt cho ngôn ngữ tự nhiên tiếng Việt (kể cả yêu cầu sơ sài, thiếu cấu trúc hoặc không dấu/sai chính tả).

## Điểm nổi bật (`v4.0`)
- **680/680 mẫu đạt chuẩn Grade S (`100%`):** Trung bình toàn thư viện **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), **`0` Grade A/B/C**, **`100%` Variable Parity 1:1**, **`100%` Messy-Input Guard**, **`100%` Self-Verify** và **`100%` Framework Coverage**. Gồm `150` mẫu nền (`PROMPTS_PART_1..9`) và **`530` mẫu chuyên sâu thuộc 14 Domain Packs** covering **AI + Tool Free Tạo Asset Game**, **Đa Vibe Game** (`Diablo IV / PoE 2`, `Don't Starve Together 2.5D`, `Hades`, `Darkest Dungeon`, `Hollow Knight`, `Soulsborne`, `Anime 3D`, `HD-2D`, `PS1 Retro`, `Cozy`), **Skill VFX**, **Combat Animation**, **Graphic Design** & **Full-Stack AI**.
- **Dây chuyền Sản xuất Đa bước (`Dây chuyền Asset` Tab — 8 Pipelines):** Kết nối các prompt đơn lẻ thành **8 dây chuyền 5 bước liên hoàn** (Diablo/PoE2 Hero 3D 0đ, Don't Starve Together 2.5D, ARPG Skill VFX + SFX, Modular Dungeon + Trim Sheet, Stylized Hades/Anime + Sprite Baker, Brand Identity/CMYK Print, Solo Indie Vertical Slice, Production RAG + Multi-Agent CI/CD) — điền Shared Context 1 lần, cập nhật live toàn bộ 5 bước, đánh dấu tiến độ, mở thẳng từng bước vào Playground hoặc tải file SOP `.md`.
- **Chuyển đổi Trực tiếp Ảnh & 3D AI (`PlaygroundModal`):** Switcher tức thì giữa **`Chat LLM (5 mô hình)`** và **`Ảnh & 3D AI`** xuất preset sẵn sàng dán cho **ComfyUI / Flux.1 Dev** (Positive/Negative/IP-Adapter), **Midjourney v6.1** (`/imagine prompt: ... --ar ... --v 6.1 --no ...`), và **Hunyuan3D / TRELLIS** (Unlit Neutral Seed + Blender Cleanup) với 4 tỷ lệ khung hình (`1:1`, `16:9`, `4:5`, `3:2`).
- **Tab riêng cho từng lĩnh vực (`DomainTabsBar`) & lọc sâu (`FilterWorkbench`):** `9` tab lĩnh vực + `45` chuyên đề con + `15` Quick Use-Case Presets, tìm kiếm tiếng Việt không dấu, bộ lọc đa chọn, Tag Explorer `AND`/`OR`, chế độ `Grid`/`List` và `BulkSelectionBar`.
- **Tối ưu hiệu năng 60fps:** `ShaderBackdrop` (Three.js GLSL) được **lazy-load** qua `React.lazy` + `<Suspense>`, tách `three` (`466.64 kB`) khỏi bundle khởi đầu (`index`: `346.18 kB`), bảo đảm **`14` test suites / `83` tests** xanh hoàn toàn.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và kết quả benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
