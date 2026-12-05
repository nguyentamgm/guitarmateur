import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Minor triad — inversion 1 và inversion 2 trên 3 dây 1–2–3',
  summary:
    'Hạ bậc 3 xuống một phím ở cả ba inversion trên 3 dây đầu để chạy minor triad 1 – ♭3 – 5 dọc cần đàn.',
  howItWorks: [
    'Tương tự major triad, hạ bậc 3 xuống nửa cung ở cả ba vị trí sẽ cho minor triad: thế root (1 – ♭3 – 5), inversion 1 (♭3 – 5 – 1) và inversion 2 (5 – 1 – ♭3).',
    'Với Cm (C – E♭ – G), ba shape trên dây 3 – 2 – 1 nằm ở 5 – 4 – 3 (root trên dây 3), 8 – 8 – 8 (root trên dây 1) và 12 – 13 – 11 (root trên dây 2).',
    'Để ý thế chặn phẳng phím 8 ở inversion 1—một ngón giữ gọn cả ba dây khi bậc ♭3 nằm ở dây thấp nhất trong ba dây.',
  ],
  variants: {
    all: 'Cm · cả 3 thế',
    root: 'Thế root (1–♭3–5)',
    inv1: 'Inversion 1 (♭3–5–1)',
    inv2: 'Inversion 2 (5–1–♭3)',
  },
  fretboardNote:
    'Root (1) tô xanh dịch từ dây 3 (phím 5) lên dây 1 (phím 8) rồi sang dây 2 (phím 13), bậc ♭3 tô trắng và bậc 5 tô xám. Giữ 3 dây 6, 5, 4 im lặng.',
  patternNote:
    'Rải nối tiếp cả ba vị trí dọc cần đàn hoặc chọn riêng từng inversion để luyện; tập đủ Lên, Xuống và Lên–xuống.',
  backingNote:
    'Tập trên vòng hợp âm thứ i – iv – v – i (mặc định Cm – Fm – Gm – Cm), nên các shape Cm ở trên khớp ngay bar 1; tới Fm và Gm, trượt một shape về root của hợp âm đó. Shape và tab luôn vẽ ở Cm: nếu chọn A, E hoặc D (Am, Em, Dm), bạn tự dời mọi shape sang root mới.',
};
