# PromptAtlas Studio (`v4.2`)

Thư viện **700 Master Prompt & Prompt Template** đạt **100% Grade S (`700/700`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`) — tích hợp **Dual-Track Cloud Asset Studio (2 Trường phái · Zero Local GPU)** kèm bộ ba công cụ hỗ trợ toàn diện **`P0 Param Finder` · `P1 Style DNA Lock` · `P2 Critic & Fix Loop`** cho **`DST`**, **`Diablo IV`** và **`PoE 2`**.

## Điểm nổi bật (`v4.2`)
- **Trợ lý Tìm Params & JSON Auto-Fill (`ParamFinderDrawer` — P0):** Dành riêng cho người chưa rành thông số kỹ thuật — gồm preset 1-click (`DST 2.5D Ink`, `Diablo IV Grimdark`, `PoE 2 Vaal Baroque`, `Indie Nhẹ 60fps`), bộ sinh **Prompt Tìm Params** 2 chế độ (`1 phát ra JSON` hoặc `AI hỏi 3 câu trắc nghiệm A/B/C`), và ô dán phản hồi AI tự điền khít toàn bộ biến số.
- **Khóa Style DNA Toàn Game (`ProjectStyleDnaBar` — P1):** Chọn ngay **`DST Kit`**, **`Diablo IV Kit`**, **`PoE 2 Kit`** hoặc trích xuất Style DNA từ ảnh mẫu của bạn; tự động lưu trên `localStorage` và tiêm `<project_style_dna>` vào Prompt, Playground Cloud/Script, và cả `12` Dây chuyền 5 Bước để giữ 50–100 asset đồng nhất ánh sáng, mã màu Hex, tỷ lệ `1m`, `--sref`/Seed.
- **Vòng lặp Chẩn đoán & Sửa lỗi Asset (`Critic & Fix Loop` — P2):** Tab **`Sửa lỗi & Tinh chỉnh (Critic)`** ngay trong `PlaygroundModal` bắt bệnh và xuất bản vá cho **Ảnh 2D (Web AI)**, **Mesh 3D (Meshy/Tripo/Hunyuan Cloud)**, **Script Blender `.py` 4.2+ (Colab)**, và **Engine LookDev (Godot/Unity)** kèm ô dán Traceback.
- **700/700 mẫu chuẩn Grade S (`100%`):** Trung bình **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), `165` mẫu riêng cho `Game & 3D Art` (`15` Domain Packs), `47` subtopics, `17` presets, **`17` test suites / `94` tests** xanh hoàn toàn.
- **2 Trường phái Tạo Asset Không Cần AI Local:** **T.Phái 1** (Google Colab / Blender Cloud `bpy` `.py` download, Python Pillow Atlas, Pure SVG Skill Tree, `.gdshader`/HLSL) & **T.Phái 2** (Leonardo.ai, Recraft V3, Meshy/Tripo3D Web, Midjourney Web, Hunyuan3D Cloud Space, Ideogram, Mixamo Web, Photopea Web, Blender MCP QC).

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và số liệu benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
