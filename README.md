# PromptAtlas Studio (`v3.2`)

Thư viện **600+ Master Prompt & Prompt Template** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`), tối ưu đặc biệt cho ngôn ngữ tự nhiên tiếng Việt (kể cả yêu cầu sơ sài, thiếu cấu trúc hoặc không dấu/sai chính tả).

## Điểm nổi bật (`v3.2`)
- **600 mẫu prompt được kiểm định chất lượng:** Gồm `150` mẫu nền (`PROMPTS_PART_1..9`) và **`450` mẫu chuyên sâu thuộc 11 Domain Packs** — nổi bật với gói mới **+90 mẫu Game Dev, Đồ họa In ấn, Game Assets 2D/3D, Concept Art & Blender 3D**.
- **Khám phá đa tầng & lọc sâu (`FilterWorkbench`):**
  - `9` danh mục tiếng Việt (thêm **`Game, Art & Blender`** và mở rộng **`Thiết kế Đồ họa, UI & 3D`**) kèm **`41` chuyên đề con** (`100%` độ phủ) và **`11` Quick Use-Case Presets** (`Game Design/Unity/UE5/Godot`, `Blender 3D & Game Assets`, `Thiết kế Đồ họa/Logo/In ấn`, `Shopee/TikTok`, `Slide & Báo cáo`, `Content & Video`, `Lập trình`, `RAG/Agent`, `SQL & BI`, `Phỏng vấn/CV`, `Hợp đồng/Đời sống`).
  - Tìm kiếm **không cần dấu tiếng Việt**, bộ lọc đa chọn **Model / Độ khó**, **Grade S (90+)**, **Nổi bật**, **5 chế độ sắp xếp**, **Tag ngữ cảnh** + **Tag Explorer Popover** hỗ trợ khớp `AND` / `OR`.
  - Chế độ **Lưới ↔ Danh sách (`Grid`/`List`)** và thanh thao tác hàng loạt **Multi-Select (`BulkSelectionBar`)** hỗ trợ lưu tất cả, gán/tạo Collection, xuất JSON và chép Markdown.
- **Chất lượng đo kiểm được:** Trung bình toàn thư viện **`93.2/100`** (trung vị **`95/100`**), **`553` mẫu Grade S**, **`100%` Variable Parity 1:1** và **`100%` Framework Coverage**.
- **Intent Studio thông minh:** Thanh nhập nhanh 1 dòng gọn nhẹ tự mở rộng khi gõ, chuẩn hóa tiếng Việt không dấu, sửa lỗi gõ phổ biến bằng Damerau-Levenshtein và định tuyến ý định qua `INTENT_LEXICON` phủ cả Game/Blender/Graphic Design.
- **Kiến trúc tối ưu cho 600+ mẫu:** Bộ nhớ nén delta **`v7`** (`promptatlas_prompt_state_v7`), `WeakMap` cache và Vite chunk splitting cho từng domain pack (`12` test suites / `78` tests).

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 92
npm run build
npm run dev
```

Xem chi tiết kiến trúc và kết quả benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).

