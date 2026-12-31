# STYLE_BLUEPRINT.md — Phong cách Animation Người Que 2D

Tài liệu chuẩn hóa dựa trên phân tích **3 video mẫu** (đều ở chuẩn **24 fps**):
1. `2 Gods vs 3000 Stickmen` (BuuBARI — `1920x1080`, `24fps`, `85.0s`)
2. `Red vs Black 2021` (Micromist — `1920x1080`, `24fps`, `247.5s`)
3. `KJ's Final Ride Ft King` (`1280x720`, `24fps`, `429.9s`)

---

## 1. Nhịp dựng chuẩn (Pacing & Timing)
- **Tốc độ khung hình:** `24 fps` (hoặc `30 fps` trong Remotion, quy đổi 1–3 frame hitstop tương ứng `40–120 ms`).
- **Cấu trúc 1 cảnh đánh nhau chuẩn (10–20 giây):**
  1. **Establishing / Standoff (1.0–2.0s):** Toàn cảnh đối đầu, nhịp thở nhẹ, cắt cảnh tĩnh ~2.0s nếu có thoại/tạo căng thẳng.
  2. **Anticipation / Build-up (0.4–0.8s):** Lùi thân, gồng năng lượng, zoom nhẹ `1.0 → 1.05`.
  3. **Dash & Exchange (1.5–4.0s):** Cắt nhanh `0.5–1.2s`, speed lines, motion smear hình lưỡi liềm bám theo tay/chân.
  4. **Impact Beat (Hit-stop 2–4 frame):** Khựng hình ngay điểm chạm, chớp `impactFrame` 1–2 frame (trắng/đen-trắng hoặc đảo màu), kèm `screenShake` tắt dần và `shockwave`.
  5. **Knockback & Environment Reaction (0.8–1.5s):** Nhân vật văng theo quỹ đạo ngang/chéo, để lại vết nứt đất, bụi và sỏi đá văng.
  6. **Escalation / Climax (2.0–3.5s):** Đổi bảng màu nền sang tối/tương phản cao, tung chiêu cuối, zoom punch `1.02 → 1.13`.
  7. **Settle / End Beat (1.0–1.5s):** Hạ nhịp, trở về tư thế thủ, hiện tiêu đề hoặc giữ dư âm.

## 2. Bố cục & Bảng màu (Environment & Contrast)
Nguyên tắc cốt lõi: **Nền tối giản, tương phản cao để nổi bật silhouette người que mảnh.**

| Chế độ cảnh | Màu trời / Nền | Màu mặt đất | Màu nhấn / VFX | Dùng khi |
| --- | --- | --- | --- | --- |
| **Dojo Sáng (Clean)** | `#ffffff` → `#f4f4f5` | `#e5e7eb` | `#111111`, `#ff1a1a` | Mở đầu, đánh kỹ thuật rõ đòn |
| **Pastel Escalation** | `#ec8ce0` → `#ffffff` | `#f8e1f6` | `#2b1d2e`, `#fde047`, `#ef4444` | Đánh đông / tăng tốc |
| **Slate Mid-Fight** | `#94a3b8` → `#cbd5e1` | `#7c6f8a` | `#f97316`, `#38bdf8` | Giao tranh cao trào giữa trận |
| **Dark Climax** | `#0f172a` → `#1e293b` | `#0b1120` | `#38bdf8`, `#dc2626`, `#facc15` | Chiêu cuối, Black Flash, Rasengan |

## 3. Quy tắc chuyển động (Animation Rules)
- **Tư thế mở đầu & nghỉ:** Luôn giữ góc khớp sẵn sàng chiến đấu (`guard`), thân hơi nghiêng `8–12°`, nhịp thở `±4px`.
- **Anticipation (Lấy đà):** Trước mọi cú đấm mạnh phải có 6–12 frame kéo tay/vai ngược lại (`windup`).
- **Motion Smear:** Thêm vệt cong mảnh (crescent arc) khi tốc độ đòn cao để không bị cứng khớp.
- **Hit-stop:** Khựng `2–4 frame` ngay tại khoảnh khắc va chạm; không dùng easing mềm cho đòn trúng.
- **Tương tác môi trường:** Mỗi cú đáp mạnh hoặc va chạm nặng sinh ra ít nhất 1 trong 3 yếu tố: `groundCrack`, `dustPuff`, `debrisChunk`.

## 4. Camera & Chuyển cảnh
- **Hard Cut:** Giữa các nhịp thoại tĩnh (~2.0s) hoặc đổi góc đột ngột.
- **1-Frame Flash Cut:** Đúng thời điểm va chạm mạnh (`0.04–0.08s`).
- **Whip Pan:** Khi một nhân vật bị đánh văng xa hoặc lao tốc độ cao.
- **Screen Shake:** Cường độ `12–28px`, tắt dần tuyến tính trong `12–26 frame`.
- **Zoom Punch:** Phóng `1.0 → 1.07–1.13` đúng impact rồi thu về `1.0`.
