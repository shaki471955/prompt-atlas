# PromptAtlas Studio (`v4.1`)

Thư viện **700 Master Prompt & Prompt Template** đạt **100% Grade S (`700/700`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`) — tích hợp **Dual-Track Cloud Asset Studio (2 Trường phái · Zero Local GPU)** chuyên sâu cho **`DST`**, **`Diablo IV`** và **`PoE 2`**.

## Điểm nổi bật (`v4.1`)
- **700/700 mẫu đạt chuẩn Grade S (`100%`):** Trung bình toàn thư viện **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), **`0` Grade A/B/C**, **`100%` Variable Parity 1:1**, **`100%` Messy-Input Guard**, **`100%` Self-Verify** và **`100%` Framework Coverage**. Gồm `150` mẫu nền (`PROMPTS_PART_1..9`) và **`550` mẫu thuộc 15 Domain Packs** (riêng `Game & 3D Art` đạt `165` prompts với pack **`gameCloudDualTrackPack`**).
- **2 Trường phái Tạo Asset Game Không Cần AI Local (DST · Diablo IV · PoE 2):**
  - **Trường phái 1 — Free / Cloud Code:** AI viết script `bpy` chạy Blender Cloud / Google Colab headless (`blender --background --python ...`), Python Pillow batcher/spritesheet, Pure SVG Skill Tree & shader thuần (`.gdshader` / HLSL).
  - **Trường phái 2 — AI + Plugin Web Ngoài:** Prompt, tham số & QC pipeline cho **Leonardo.ai Web**, **Recraft V3**, **Meshy.ai / Tripo3D Web**, **Midjourney Web**, **Hunyuan3D Cloud Space**, **Ideogram**, **Mixamo Web**, **Photopea Web** & **Blender MCP QC**.
- **Dây chuyền Sản xuất 5 Bước (`Dây chuyền Asset` — 12 Pipelines):** Khởi đầu với `6` dây chuyền cho **`DST`**, **`Diablo IV`** và **`PoE 2`** ở cả 2 Trường phái + `6` dây chuyền studio; tích hợp bộ lọc **Trường phái + Vibe Game**, tự lưu trạng thái `localStorage`, và **Output Chaining** truyền kết quả Bước `N-1` vào `<previous_step_output source_step="Bước N-1">` của Bước `N`. Tìm và mở trực tiếp từ **`Ctrl+K` (`CommandPalette`)** hoặc **`IntentStudioPanel`**.
- **Playground Cloud & Script Adapter (`PlaygroundModal`):** Switcher **`Chat LLM (5 mô hình)`** ↔ **`Công cụ Cloud & Script (2 Trường phái)`** tách biệt vibe `Diablo IV`, `PoE 2`, `DST`, hỗ trợ `Blender Cloud (.py)` (kèm nút **`Tải script .py`** chạy ngay trên cloud), `Leonardo.ai`, `Meshy / Tripo 3D`, `Midjourney`, `Hunyuan3D Space`.
- **Taxonomy & Discovery (`47` Subtopics · `17` Presets):** `9` tab lĩnh vực + `11` chuyên đề con cho `Game & 3D Art`, tìm kiếm tiếng Việt không dấu và `14` test suites / `86` tests xanh hoàn toàn.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và số liệu benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
