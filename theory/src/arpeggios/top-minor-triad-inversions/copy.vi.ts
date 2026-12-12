import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Minor triad — thế root và 2 inversion trên 3 dây 1–2–3',
  summary:
    'Hạ bậc 3 xuống nửa cung ở cả 3 shape trên 3 dây đầu (Am, Em và Dm shape), rồi nối vòng i – iv – v – i gọn ngay trong phím 3–6.',
  howItWorks: [
    'Từ ba shape major triad, chỉ cần hạ bậc 3 xuống một phím (nửa cung) là có đủ ba shape minor triad trên dây 3 – 2 – 1:',
    [
      'Thế root (1 – ♭3 – 5): bậc thang chéo của Am shape, root ở dây 3.',
      'Inversion 1 (♭3 – 5 – 1): một ngón chặn phẳng cả 3 dây từ Em shape, root ở dây 1.',
      'Inversion 2 (5 – 1 – ♭3): open chord Dm dời lên, root ở dây 2.',
    ],
    'Với Cm (C – E♭ – G), ba shape nối dọc dây 3 – 2 – 1 tại 5 – 4 – 3 (phím 3–5), 8 – 8 – 8 (phím 8) và 12 – 13 – 11 (phím 11–13).',
    'Khi vào vòng hợp âm thứ i – iv – v – i (Cm – Fm – Gm – Cm), ghép cả ba thế giữ tay trái gọn trong phím 3–6:',
    [
      'Cm thế root: 5 – 4 – 3 (root ở dây 3).',
      'Fm inversion 2: 5 – 6 – 4 (giữ chung nốt C ở dây 3, root ở dây 2).',
      'Gm inversion 1: chặn phẳng 3 – 3 – 3 (root ở dây 1), rồi về lại Cm (5 – 4 – 3).',
    ],
  ],
  variants: {
    all: 'Cm · 3 thế dọc cần đàn',
    changes: 'i–iv–v–i · Cm–Fm–Gm–Cm (phím 3–6)',
    root: 'Thế root (1–♭3–5 · Am shape)',
    inv1: 'Inversion 1 (♭3–5–1 · Em shape)',
    inv2: 'Inversion 2 (5–1–♭3 · Dm shape)',
  },
  fretboardNote:
    'Ba dây trầm 6, 5, 4 luôn chặn im lặng (×). Chuyển giữa bản đồ leo 3 khung dọc Cm (khung 1, 2, 3) và box i–iv–v–i trong phím 3–6 — bấm Bắt đầu ở mẫu i–iv–v–i để xem từng shape thứ sáng lên theo mỗi bar.',
  patternNote:
    'Mỗi bar nhịp 4/4 gồm 8 nốt móc đơn (4/4 thẳng hoặc Shuffle): hướng Lên và Xuống luyện gảy cross-picking nhóm 3+3+2 qua dây 3–2–1, còn Lên–xuống chạy hai đợt sóng 4 nốt mỗi bar. Lặp riêng từng shape — đặc biệt là thế chặn phẳng phím 8 để 3 dây vang sạch không dính tiếng — trước khi chạy bài 4 bar.',
  backingNote:
    'Đánh thẳng mẫu i–iv–v–i (Cm – Fm – Gm – Cm) trong phím 3–6 trên backing giọng C thứ mặc định. Khi đổi backing sang A, E hoặc D (Am, Em, Dm), dời đúng cụm 3 shape sang giọng mới (ví dụ giọng Am quanh phím 0–5: Am thế root ở 2–1–0, Dm inv 2 ở 2–3–1, Em inv 1 ở 0–0–0 hoặc inv 2 ở 4–5–3).',
};
