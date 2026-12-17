# PromptAtlas Studio (`v4.3`)

Thư viện **700 Master Prompt & Prompt Template** đạt **100% Grade S (`700/700`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`) — nâng cấp lên **Full-Game Asset Production Studio (`v4.3`)**: từ 1 ý tưởng thô đến trọn bộ **20–100 assets đồng bộ** cho **`DST`**, **`Diablo IV`** và **`PoE 2`** trên công cụ **Cloud / Web Free (Zero Local AI GPU)**.

## Điểm nổi bật (`v4.3`)
- **Asset Bible & Multi-Project Studio (`AssetBibleSection` + `ProjectStyleDnaBar`):** Chuyển đổi & tạo nhiều dự án song song (`DST — 18 assets`, `Diablo IV — 20 assets`, `PoE 2 — 20 assets` hoặc tự nhờ AI sinh danh sách Asset Bible JSON), đổi trạng thái tiến độ (`Chưa làm → Đã tạo Prompt → Đã sinh Asset → Đã vào Engine`), và bấm 1 phát mở thẳng từng asset sang Prompt / Colab / Dây chuyền 5 Bước / Critic đã điền sẵn Style DNA & ngân sách.
- **1-Click Google Colab `.ipynb` Packager (`colabNotebookBuilder.ts`):** Tải trực tiếp file `.ipynb` chuẩn Google Colab Free cho **từng Asset** (kèm script Blender 4.2.3 LTS headless, xuất `.glb` + **bảng ảnh QA 4 góc `turntable_qa.png`** + `qa_report.json` nén `.zip`) hoặc **Batch Pack** hàng loạt props/environment trong Asset Bible.
- **Nối mạch Pipeline ↔ Công cụ Web/Colab ↔ Critic + Full Project Kit Backup (`TransferModal` v2):** Bấm thẳng **`Công cụ / Colab`** hoặc **`Lỗi? Sửa Critic`** ngay trên từng bước của `12` dây chuyền; sao lưu & khôi phục trọn bộ Dự án Game (`Style DNA + Asset Bible + Tiến độ Pipeline + Custom Prompts`) qua 1 tệp `Project Kit .json`.
- **Nền tảng v4.2 (`P0 + P1 + P2`) tích hợp sâu:** `ParamFinderDrawer` (preset 1-click + JSON Auto-Fill), `ProjectStyleDnaBar` (`<project_style_dna>` khóa toàn cục), và Tab **`Sửa lỗi & Tinh chỉnh (Critic)`** chẩn đoán lỗi 2D / Mesh 3D / Blender `.py` / Engine LookDev.
- **700/700 mẫu chuẩn Grade S (`100%`):** Trung bình **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), `165` mẫu riêng cho `Game & 3D Art` (`15` Domain Packs), `47` subtopics, `17` presets, **`20` test suites / `102` tests** xanh hoàn toàn.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và số liệu benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
