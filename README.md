# PromptAtlas Studio (`v3.0`)

Thư viện **510+ Master Prompt & Prompt Template** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`), tối ưu đặc biệt cho ngôn ngữ tự nhiên tiếng Việt (kể cả yêu cầu sơ sài, thiếu cấu trúc hoặc không dấu/sai chính tả).

## Điểm nổi bật (`v3.0`)
- **510 mẫu prompt được kiểm định chất lượng:** Gồm `150` mẫu nền (`PROMPTS_PART_1..9`) và **`360` mẫu chuyên sâu thuộc 8 Domain Packs** (`45` mẫu/pack, cân bằng đều `9` mẫu cho mỗi Target Model).
- **8 lĩnh vực cốt lõi:** `Engineering` (`67`), `Product & Business` (`66`), `Office & Slides` (`64`), `Graphics & 3D` (`63`), `Research & Data` (`63`), `AI Agents & Automation` (`63`), `Writing & Content` (`62`), `Learning & Career` (`62`).
- **Chất lượng đo kiểm được:** Trung bình toàn thư viện **`93.1/100`** (trung vị **`97/100`**), **`463` mẫu Grade S**, **`100%` Variable Parity 1:1** và **`100%` Framework Coverage**.
- **Intent Studio thông minh:** Tự động chuẩn hóa tiếng Việt không dấu, sửa lỗi gõ phổ biến bằng Damerau-Levenshtein và định tuyến ý định qua `INTENT_LEXICON` mở rộng cho mọi tác vụ thực chiến.
- **Kiến trúc tối ưu cho 500+ mẫu:**
  - Bộ nhớ trình duyệt nén delta **`v7`** (`promptatlas_prompt_state_v7`) chỉ lưu prompt tự tạo và thay đổi vote/copy (`< 20 KB`).
  - Lưới hiển thị phân trang gia tăng (`+24 mẫu`, `+72 mẫu`, `Hiện tất cả`) với `React.memo`, `WeakMap` cache và tách chunk Vite theo từng pack.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 92
npm run build
npm run dev
```

Xem chi tiết kiến trúc và kết quả benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
