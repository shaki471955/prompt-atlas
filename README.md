# PromptAtlas Studio (`v3.3`)

Thư viện **680+ Master Prompt & Prompt Template** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`), tối ưu đặc biệt cho ngôn ngữ tự nhiên tiếng Việt (kể cả yêu cầu sơ sài, thiếu cấu trúc hoặc không dấu/sai chính tả).

## Điểm nổi bật (`v3.3`)
- **680 mẫu prompt được kiểm định chất lượng:** Gồm `150` mẫu nền (`PROMPTS_PART_1..9`) và **`530` mẫu chuyên sâu thuộc 14 Domain Packs** — nổi bật với `+80` mẫu chuyên cho **AI + Tool Free Tạo Asset Game** (`Hunyuan3D`, `TRELLIS`, `ComfyUI`, `Material Maker`, `Krita`, `Blender`, `Mixamo`, `Cascadeur`), **Đa Vibe Game** (`Diablo IV / PoE 2`, `Don't Starve Together 2.5D`, `Hades`, `Darkest Dungeon`, `Hollow Knight`, `Soulsborne`, `Anime 3D`, `HD-2D`, `PS1 Retro`, `Cozy`) và **Skill VFX / Combat Animation / Character**.
- **Tab riêng cho từng lĩnh vực (`DomainTabsBar`) & lọc sâu (`FilterWorkbench`):**
  - Mỗi trong **`9` lĩnh vực** là một tab làm việc độc lập xếp theo thứ tự ưu tiên sáng tạo (`Đồ họa & Thiết kế` → `Asset Game, Art & Blender` → `Kỹ thuật Phần mềm` → ...), đi kèm **`45` chuyên đề con** (`9` chuyên đề trong `Asset Game, Art & Blender`) và **`15` Quick Use-Case Presets**.
  - Tìm kiếm **không cần dấu tiếng Việt**, bộ lọc đa chọn **Model / Độ khó**, **Grade S (90+)**, **Nổi bật**, **5 chế độ sắp xếp**, **Tag ngữ cảnh** + **Tag Explorer Popover** hỗ trợ khớp `AND` / `OR`.
  - Chế độ **Lưới ↔ Danh sách (`Grid`/`List`)** và thanh thao tác hàng loạt **Multi-Select (`BulkSelectionBar`)** hỗ trợ lưu tất cả, gán/tạo Collection, xuất JSON và chép Markdown.
- **Chất lượng đo kiểm được:** Trung bình toàn thư viện **`94.0/100`** (`avg=94/100`, trung vị **`97/100`**), **`633` mẫu Grade S**, **`100%` Variable Parity 1:1** và **`100%` Framework Coverage**.
- **Intent Studio thông minh:** Thanh nhập nhanh 1 dòng gọn nhẹ tự mở rộng khi gõ, chuẩn hóa tiếng Việt không dấu, sửa lỗi gõ phổ biến bằng Damerau-Levenshtein và định tuyến ý định qua `INTENT_LEXICON` phủ trọn Game Asset / Diablo / PoE2 / DST / Blender / AI Free Tools.
- **Kiến trúc tối ưu cho 680+ mẫu:** Bộ nhớ nén delta **`v7`** (`promptatlas_prompt_state_v7`), `WeakMap` cache và Vite chunk splitting cho từng domain pack (`12` test suites / `79` tests).

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 92
npm run build
npm run dev
```

Xem chi tiết kiến trúc và kết quả benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
