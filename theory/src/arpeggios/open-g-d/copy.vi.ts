import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Rải open chord G và D (bộ khung giọng G trưởng)',
  summary:
    'Chuyển điểm gảy tay phải từ 6 dây của G sang 4 dây của D để mỗi arpeggio luôn bắt đầu gọn từ root.',
  howItWorks: [
    'Hợp âm G (1 – 3 – 5: G – B – D) rải đủ 6 dây bắt đầu từ root ở dây 6 phím 3.',
    'Hợp âm D (1 – 3 – 5: D – F♯ – A) bắt đầu từ dây 4 buông và chặn dây 6, dây 5 để âm trầm không bị đục.',
    'Tập chuyển tay phải gọn gàng giữa dây 6 (G) và dây 4 (D) giúp giữ chắc bộ khung I–V trong giọng G trưởng.',
  ],
  variants: {
    g: 'G (6 dây)',
    d: 'D (4 dây)',
  },
  fretboardNote:
    'G dùng cả 6 dây; D chặn dây 6 và dây 5 (×). Root (1) tô xanh, bậc 3 tô trắng và bậc 5 tô xám.',
  patternNote:
    'Chú ý dây xuất phát của pick: dây 6 cho G và dây 4 cho D. Tập hướng Lên, Xuống và Lên–xuống mà không gảy nhầm dây trầm.',
  backingNote:
    'Rải theo vòng hợp âm I – V – I – V (G – D – G – D), đặt phách 1 đúng dây root của mỗi hợp âm, hoặc đổi sang giọng D và A.',
};
