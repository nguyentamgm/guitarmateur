import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major triad — inversion 1 và inversion 2 trên 3 dây 1–2–3',
  summary:
    'Chơi cùng ba nốt 1 – 3 – 5 của major triad qua ba vị trí dọc 3 dây 3 – 2 – 1, theo dấu nốt root dịch chuyển qua từng dây.',
  howItWorks: [
    'Mọi major triad đều chỉ gồm ba bậc 1 – 3 – 5. Đặt bậc 1 ở dây 3 là thế root (1 – 3 – 5), đặt bậc 3 ở dây 3 là inversion 1 (3 – 5 – 1) và đặt bậc 5 ở dây 3 là inversion 2 (5 – 1 – 3).',
    'Với C trưởng (C – E – G), ba shape nối liền dọc cần đàn trên dây 3 – 2 – 1: thế root ở 5 – 5 – 3 (root trên dây 3), inversion 1 ở 9 – 8 – 8 (root trên dây 1) và inversion 2 ở 12 – 13 – 12 (root trên dây 2).',
    'Nắm cả ba vị trí giúp bạn nối các hợp âm ngay sát nhau thay vì phải nhảy xa mỗi khi đổi hợp âm.',
  ],
  variants: {
    all: 'C · cả 3 thế',
    root: 'Thế root (1–3–5)',
    inv1: 'Inversion 1 (3–5–1)',
    inv2: 'Inversion 2 (5–1–3)',
  },
  fretboardNote:
    'Root (1) tô xanh dịch từ dây 3 (phím 5) lên dây 1 (phím 8) rồi sang dây 2 (phím 13). Giữ 3 dây 6, 5, 4 im lặng.',
  patternNote:
    'Rải nối tiếp cả ba vị trí dọc cần đàn hoặc chọn riêng từng inversion để luyện; tập đủ Lên, Xuống và Lên–xuống.',
  backingNote:
    'Tập trên vòng hợp âm I – IV – V – I (mặc định C – F – G – C), nối các inversion gần nhau quanh vùng phím 3–8 (hoặc đổi giọng sang G, D).',
};
