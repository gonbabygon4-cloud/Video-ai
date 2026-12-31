# AGENTS.md — Quy trình tự động dựng video Stickman Fight

Khi người dùng đưa **1 chủ đề hoặc kịch bản ngắn** (ví dụ: *"Luffy đấu Naruto tranh đồ ăn"*, *"Itadori đối đầu Luffy"*), hãy tự động thực hiện đúng 3 bước sau:

## Bước 1: Đọc cấu hình & lập Storyboard
1. Đọc `docs/STYLE_BLUEPRINT.md`, `config/camera_vfx_presets.json`, và `config/characters.json`.
2. Lập bảng **storyboard theo từng shot** (mỗi shot ghi rõ: mốc thời gian/frame, hành động, **kỹ năng nguyên tác** lấy từ `config/characters.json`, bối cảnh/bảng màu, preset camera và VFX/SFX).
3. Giữ đúng nhịp chuẩn `24/30 fps`: mở đầu thủ → lấy đà (`windup`) → giao tranh có `hitStop` & `motionSmear` → cao trào có `impactFrame` + `shockwave` + `screenShake` → hạ nhịp.

## Bước 2: Viết code scene trong Remotion
1. Tạo scene mới trong `src/scenes/<TenScene>.tsx`.
2. Bắt buộc dùng chung `StickmanRig` (`src/components/StickmanRig.tsx`) thông qua các nhân vật:
   - `Itadori` (`src/components/characters/Itadori.tsx`)
   - `Naruto` (`src/components/characters/Naruto.tsx`)
   - `Luffy` (`src/components/characters/Luffy.tsx`)
3. Áp dụng thông số camera/VFX khớp `config/camera_vfx_presets.json` (có thể dùng `spring()` và `interpolate()` của Remotion).
4. Đăng ký `<Composition>` mới trong `src/Root.tsx` và thêm script render trong `package.json` nếu cần.

## Bước 3: Kiểm tra, Render & Push
1. Chạy `npm run typecheck` để đảm bảo không lỗi TypeScript.
2. Chạy `npx remotion render src/index.ts <CompositionId> out/<ten-file>.mp4` để kiểm tra video đầu ra.
3. Commit và push mã nguồn lên nhánh `main` của repo.
