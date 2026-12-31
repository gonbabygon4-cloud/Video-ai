# Stickman Fight Rig (Remotion + SVG)

Hệ thống nhân vật người que bằng SVG có khớp xương động (`StickmanRig`) xây dựng bằng **Remotion** + **TypeScript**, điều khiển góc khớp bằng `spring()` và `interpolate()`.

## Nhân vật
1. **Itadori** (`src/components/characters/Itadori.tsx`): đầu tròn trắng, tóc hồng nhọn undercut đen, vạch nhỏ dưới mắt, cổ áo hoodie đỏ, nắm tay có hiệu ứng năng lượng xanh.
2. **Naruto** (`src/components/characters/Naruto.tsx`): đầu tròn trắng, tóc vàng nhọn, băng trán xanh + dải băng bay, ria mèo, áo khoác mở cam-đen + túi hông, tay cầm quả cầu Rasengan xoay.
3. **Luffy** (`src/components/characters/Luffy.tsx`): đầu tròn trắng, mũ rơm vàng viền đỏ, tóc đen rối, vết sẹo dưới mắt, áo gi-lê đỏ mở + đai vàng, hỗ trợ đòn đấm vươn dài (`stretch`).

## Chạy & Render
```bash
npm install
npm run dev       # Mở Remotion Studio để xem trước FightDemo & CharacterShowcase
npm run typecheck # Kiểm tra TypeScript
npm run render    # Render video demo 5s -> out/fight-demo.mp4
```

## Cấu trúc chính
- `src/types/rig.ts` — Kiểu dữ liệu góc khớp (`Pose`, `LimbAngles`), hàm `interpolatePose` và các pose mẫu (`guard`, `windup`, `dash`, `punch`, `recoil`, `stretchPunch`).
- `src/components/StickmanRig.tsx` — Component rig SVG dùng chung (đầu, thân, vai, khuỷu tay, hông, gối).
- `src/components/effects/ImpactEffects.tsx` — Hiệu ứng va chạm, vòng sóng xung kích và tia lửa.
- `src/scenes/FightDemo.tsx` — Scene demo 5 giây (150 frame @ 30fps): đứng thủ → lấy đà → lao vào đấm va chạm → tia lửa & rung camera nhẹ → bật lùi.
- `src/scenes/CharacterShowcase.tsx` — Scene hiển thị cả 3 nhân vật cạnh nhau.
