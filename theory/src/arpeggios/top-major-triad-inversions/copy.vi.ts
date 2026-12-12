import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major triad — thế root và 2 inversion trên 3 dây 1–2–3',
  summary:
    'Nắm trọn 3 shape major triad (A, E và D shape) dọc 3 dây 3 – 2 – 1, rồi nối mượt vòng I – IV – V – I gọn trong 4 phím mà không cần nhảy xa trên cần đàn.',
  howItWorks: [
    'Inversion là giữ nguyên ba nốt của hợp âm (1 – 3 – 5) nhưng đổi nốt nằm trầm nhất: root ở dây trầm nhất là thế root, bậc 3 ở dưới cùng là inversion 1, bậc 5 ở dưới cùng là inversion 2.',
    'Trên cụm dây 3 – 2 – 1, ba cách xếp đó cắt gọn từ ba thế CAGED quen thuộc:',
    [
      'Thế root (1 – 3 – 5): phần cao của A shape, root ở dây 3.',
      'Inversion 1 (3 – 5 – 1): phần cao của E shape với ngón trỏ chặn 2 dây 1–2, root ở dây 1.',
      'Inversion 2 (5 – 1 – 3): tam giác D shape từ open chord D dời lên, root ở dây 2.',
    ],
    'Trên cùng một hợp âm C trưởng (C – E – G), ba shape xếp nối tiếp dọc cần đàn: 5 – 5 – 3 (phím 3–5), 9 – 8 – 8 (phím 8–9) và 12 – 13 – 12 (phím 12–13).',
    'Sức mạnh thật sự nằm ở lúc đổi hợp âm: trên vòng C – F – G – C (I – IV – V – I), thay vì kéo một shape nhảy từ phím 5 lên phím 10 và 12, bạn giữ tay gọn trong phím 3–6:',
    [
      'C thế root: 5 – 5 – 3 (root ở dây 3).',
      'F inversion 2: 5 – 6 – 5 (giữ nguyên nốt C chung ở dây 3, root ở dây 2).',
      'G inversion 1: 4 – 3 – 3 (root ở dây 1), rồi về lại C (5 – 5 – 3).',
    ],
  ],
  variants: {
    all: 'C · 3 thế dọc cần đàn',
    changes: 'I–IV–V–I · C–F–G–C (phím 3–6)',
    root: 'Thế root (1–3–5 · A shape)',
    inv1: 'Inversion 1 (3–5–1 · E shape)',
    inv2: 'Inversion 2 (5–1–3 · D shape)',
  },
  fretboardNote:
    'Ba dây trầm 6, 5, 4 luôn chặn im lặng (×). So sánh bản đồ leo 3 khung dọc hợp âm C (khung 1, 2, 3) với box I–IV–V–I gọn trong phím 3–6 — bấm Bắt đầu ở mẫu I–IV–V–I để thấy root (xanh) đổi dây qua từng bar: dây 3 (C) → dây 2 (F) → dây 1 (G).',
  patternNote:
    'Mỗi bar nhịp 4/4 gồm 8 nốt móc đơn (chọn 4/4 thẳng hoặc Shuffle): hướng Lên (3–2–1–3–2–1–3–2) và Xuống (1–2–3–1–2–3–1–2) luyện tay phải gảy cross-picking nhóm 3+3+2 lệch phách rất bắt tai, còn Lên–xuống (3–2–1–2 × 2) chạy sóng đều theo phách. Lặp từng shape riêng để tăng tempo trước khi ghép bài leo 4 bar và vòng I–IV–V–I.',
  backingNote:
    'Đánh thẳng mẫu I–IV–V–I (C – F – G – C) trong phím 3–6 đè lên backing giọng C mặc định, hoặc lướt dọc 3 thế ở bar 1 và bar 4. Khi đã vững, đổi backing sang giọng G, D hoặc A và tìm cụm 3 inversion nằm sát nhau ngay một vùng phím (ví dụ giọng G quanh phím 3–5: G inv 1 ở 4–3–3, C thế root ở 5–5–3, D inv 2 ở 2–3–2 hoặc thế root ở 7–7–5).',
};
