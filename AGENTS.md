# AGENTS.md — Quy trình tự động dựng video Stickman Fight

Khi người dùng đưa **1 chủ đề hoặc kịch bản ngắn** (ví dụ: *"Luffy đấu Naruto tranh đồ ăn"*, *"Gojo đối đầu Sukuna"*, *"Hiệp sĩ lửa đấu ninja bóng tối"*), hãy tự động thực hiện đúng 4 bước sau:

## Bước 1: Đọc cấu hình & mở rộng nhân vật tự động (nếu có nhân vật mới)
1. Đọc `docs/STYLE_BLUEPRINT.md`, `config/camera_vfx_presets.json`, và `config/characters.json`.
2. Nếu chủ đề xuất hiện nhân vật **chưa có trong `config/characters.json`**, tự tạo mới và lưu bổ sung vào `config/characters.json` (kèm component `src/components/characters/<TenNhanVat>.tsx` dùng `StickmanRig`) theo đúng quy chuẩn đồng bộ với 3 nhân vật gốc (**Itadori, Naruto, Luffy**):
   - **Quy chuẩn tạo hình bắt buộc:** đầu tròn trắng (`#ffffff`), biểu cảm anime tối giản, tay chân người que đen mảnh để dễ xoay khớp SVG, nét viền đen đậm, đổ bóng phẳng cel-shading nhẹ.
   - **Nhân vật có nguyên tác (anime/game/phim...):** giữ các đặc trưng nhận diện cốt lõi (kiểu tóc, màu sắc đặc trưng, sẹo/băng trán/mũ/áo khoác tối giản hoặc vũ khí đặc trưng gắn vào rig) và thiết lập **đúng bộ kỹ năng theo nguyên tác**.
   - **Nhân vật giả tưởng / gốc (OC):** tạo ngoại hình, phụ kiện nhận diện và bộ kỹ năng chiến đấu đúng theo mô tả của người dùng (nếu mô tả còn thiếu chi tiết thì tự bổ sung cho hợp vai trò và **ghi chú lại để người dùng duyệt**).

## Bước 2: Lập Storyboard
1. Lập bảng **storyboard theo từng shot** (mỗi shot ghi rõ: mốc thời gian/frame, hành động, **kỹ năng nhân vật** lấy từ `config/characters.json`, bối cảnh/bảng màu, preset camera và VFX/SFX).
2. Giữ đúng nhịp chuẩn `24/30 fps` theo `docs/STYLE_BLUEPRINT.md`: mở đầu thủ → lấy đà (`windup`) → giao tranh có `hitStop` & `motionSmear` → cao trào có `impactFrame` + `shockwave` + `screenShake` → hạ nhịp.

## Bước 3: Viết code scene trong Remotion
1. Tạo scene mới trong `src/scenes/<TenScene>.tsx`.
2. Bắt buộc dùng chung `StickmanRig` (`src/components/StickmanRig.tsx`) thông qua các nhân vật trong `src/components/characters/`.
3. Áp dụng thông số camera/VFX khớp `config/camera_vfx_presets.json` (dùng `spring()` và `interpolate()` của Remotion).
4. Đăng ký `<Composition>` mới trong `src/Root.tsx` và thêm script render trong `package.json` nếu cần.

## Bước 4: Kiểm tra, Render & Push
1. Chạy `npm run typecheck` để đảm bảo không lỗi TypeScript.
2. Chạy `npx remotion render src/index.ts <CompositionId> out/<ten-file>.mp4` để kiểm tra video đầu ra.
3. Commit và push mã nguồn lên nhánh `main` của repo.
