import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Rải open chord Am và C (hai hợp âm relative)',
  summary:
    'Gảy từng nốt 5 dây trên open chord Am và C để nghe rõ chỉ cần chuyển 1 ngón là đổi sang hợp âm relative.',
  howItWorks: [
    'Am có công thức 1 – ♭3 – 5 (A – C – E), còn C có công thức 1 – 3 – 5 (C – E – G). Nhờ có chung hai nốt C và E, đây là cặp hợp âm relative.',
    'Trên cần đàn, dây 4 (E), dây 2 (C) và dây 1 (E) giữ nguyên. Chỉ cần nhấc và chuyển 1 ngón: từ dây 3 phím 2 (A) của Am lên dây 5 phím 3 (C) của C.',
    'Bỏ dây 6 giúp nốt trầm nhất luôn là root của từng hợp âm (dây 5 buông cho Am, dây 5 phím 3 cho C).',
  ],
  variants: {
    am: 'Am (1–♭3–5)',
    c: 'C (1–3–5)',
  },
  fretboardNote:
    'Dây 6 chặn không gảy (×). Root (1) tô xanh, bậc 3 (♭3 hoặc 3) tô trắng và bậc 5 tô xám — để ý nốt nào đổi vai trò thành root giữa hai hợp âm.',
  patternNote:
    'Rải từ dây 5 xuống dây 1, mỗi phách một nốt, bỏ qua dây 6. Thử hướng Lên, Xuống và Lên–xuống ở tempo đều đặn.',
  backingNote:
    'Rải Am và C trên vòng hợp âm Am – C – G – Am để nghe cặp relative nối chuyển tự nhiên, hoặc đổi sang giọng E thứ (Em – G – D – Em).',
};
