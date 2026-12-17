# PromptAtlas Studio (`v4.4`)

Thư viện **700 Master Prompt & Prompt Template** đạt **100% Grade S (`700/700`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`) — tích hợp **Full-Game Asset Production Studio** và **Param Interviewer v2 (`v4.4`)**: tự bóc tách mọi giả định mơ hồ, phỏng vấn A/B/C đa lĩnh vực kèm trade-off, kiểm tra đầu vào & xung đột Style DNA trước khi chạy, và sản xuất trọn bộ **20–100 assets** cho **`DST`**, **`Diablo IV`** và **`PoE 2`** trên công cụ **Cloud / Web Free (Zero Local AI GPU)**.

## Điểm nổi bật (`v4.4`)
- **Param Interviewer v2 Đa Lĩnh Vực (`paramFinder.ts` + `ParamFinderDrawer.tsx`):** Mặc định mở chế độ **`Hỏi chốt giả định → JSON`** với 9 persona chuyên gia theo từng domain, tự rút trích `<constraints>` / `<output_format>` của prompt chính, giữ nguyên biến đã khóa (`<locked_params_do_not_change>`), và chế độ **`1-Chat: Hỏi xong chạy luôn`** (`all-in-one`) gộp hỏi giả định + chạy thẳng prompt chính trong 1 cuộc hội thoại.
- **Smart Auto-Fill v2 & Bộ Param Đã Lưu:** Dán 1 phát từ Clipboard, **Xem trước Diff (`trước → sau`)** trước khi áp dụng, nút **Hoàn tác (Undo)** tức thì, khóa từng biến (`Lock`) chống ghi đè, và lưu/nạp **Param Snapshots** riêng cho từng prompt qua `promptatlas_param_snapshots_v1`.
- **Compiled Input Linter & Style DNA Conflict Guard (`promptInputLinter.ts`):** Chấm điểm sẵn sàng (`0–100`) cho bộ biến sắp chạy, phát hiện biến trống, biến vẫn để nguyên `defaultValue` mẫu, input quá mỏng (`< 12` ký tự) và xung đột với Project Style DNA (vibe / engine / Zero Local GPU) kèm nút mở nhanh Trợ lý Hỏi Params.
- **Nút 1-Click `Hỏi Params` trên `PromptCard` & `AssetBibleSection`:** Mở thẳng Playground kèm Trợ lý Hỏi Params và tự nạp ngữ cảnh asset (`code`, `brief`, `budget`, `targetEngine`).
- **Build & CI Chuẩn Sản Xuất:** Tối ưu tách chunk (`workflows-data` `50.62 kB`, `skills-data` `32.15 kB`, `index` `419.10 kB`), đóng gói `sync-skills-bundle.mjs` deterministic (không làm bẩn `skillsIndex.json` khi build), khai báo tường minh `esbuild` trong `devDependencies`, chạy cổng `benchmark -- --min-avg 97` trong CI và **`21` test suites / `111` tests** xanh hoàn toàn.

## Nền tảng cốt lõi (`v4.3` + `v4.2`)
- **Asset Bible & Multi-Project Studio:** Quản lý đa dự án song song (`DST — 18 assets`, `Diablo IV — 20 assets`, `PoE 2 — 20 assets`), **1-Click Google Colab `.ipynb` Packager** (`turntable_qa.png` + `.glb` + `.zip`), **Project Style DNA Lock**, và **Tab Critic & Repair Loop**.
- **700/700 mẫu chuẩn Grade S (`100%`):** Trung bình **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), `165` mẫu riêng cho `Game & 3D Art` (`15` Domain Packs), `47` subtopics, `17` presets.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và số liệu benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
