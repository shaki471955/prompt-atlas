# PromptAtlas Studio (`v4.5`)

Thư viện **700 Master Prompt & Prompt Template** đạt **100% Grade S (`700/700`)** đa lĩnh vực, đa tác vụ và đa mô hình AI (`Claude`, `GPT`, `Gemini`, `DeepSeek`, `Universal`) — tích hợp **Unified 4-Tab Playground (`v4.5`)**, **Param Interviewer v2** và **Full-Game Asset Production Studio** (`DST`, `Diablo IV`, `PoE 2`, Zero Local AI GPU).

## Điểm nổi bật (`v4.5`)
- **Unified Single-Entry Playground (`PlaygroundModal` + `src/components/playground/`):** Gộp về **1 cửa vào duy nhất** trên thẻ prompt (`Copy` + `Playground`) và Asset Bible (`Mở Studio` tự mở Tab 1 cho asset mới `todo`). Cột trái là **Variable Inspector** thuần (Linter + Khóa biến `Lock`), cột phải chia **4 Tab** theo mạch làm việc:
  1. **`1. Tìm Params` (`ParamFinderTab.tsx`):** Không gian rộng trọn 7 cột, hỗ trợ 3 chế độ (`Hỏi chốt giả định → JSON` | `1-Chat: Hỏi xong chạy luôn` | `1 phát ra JSON`), pill khóa phạm vi biến tại chỗ, **Missing-Key Recovery** (copy 1-click câu nhắc AI điền nốt key thiếu), **Diff Preview**, **Auto-Handoff (`Áp dụng & sang Prompt chính`)**, **Hoàn tác**, và **Param Snapshots**.
  2. **`2. Prompt Chính` (`LlmOutputTab.tsx`):** Tối ưu cú pháp cho 5 mô hình LLM.
  3. **`3. Công cụ / Colab` (`AiToolOutputTab.tsx`):** Blender Cloud `.ipynb` / `.py`, Leonardo.ai, Meshy/Tripo, Midjourney, Hunyuan3D.
  4. **`4. Sửa lỗi` (`CriticOutputTab.tsx`):** Chẩn đoán & sửa lỗi 2D / Mesh 3D / Blender `.py` / Engine LookDev.
- **Độ bền & Accessibility (`StudioErrorBoundary` + WCAG Motion/ARIA):** Bọc `StudioErrorBoundary` quanh lazy `ShaderBackdrop` và `AssetBibleSection`, đồng bộ `MotionConfig` + live `prefers-reduced-motion` + CSS media rule, bổ sung `role="dialog"` / `aria-modal` cho toàn bộ modal và sửa script `run_qa_turntable.py` ép `CYCLES` CPU an toàn trên Google Colab headless.
- **700/700 Grade S (`100%`) & `21` Test Suites / `112` Tests:** Trung bình **`98.6/100`** (trung vị **`100/100`**, thấp nhất `89/100`), build production sạch không cảnh báo (`index` `443.88 kB`), `sync-skills-bundle.mjs` deterministic giữ working tree sạch.

## Lệnh phát triển & kiểm chứng

```bash
npm install
npm test
npm run benchmark -- --min-avg 97
npm run build
npm run dev
```

Xem chi tiết kiến trúc và số liệu benchmark tại [PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md).
