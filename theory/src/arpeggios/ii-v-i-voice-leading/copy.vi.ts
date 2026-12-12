import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Voice leading trên vòng ii – V7 – I (Dm7 → G7 → Cmaj7)',
  summary:
    'Nối vòng ii7 – V7 – Imaj7 gọn trong một vùng 4 phím bằng guide tone: hạ bậc ♭7 của hợp âm trước xuống 1 phím để vào bậc 3 của hợp âm sau.',
  howItWorks: [
    'Trên vòng ii – V7 – I (Dm7 – G7 – Cmaj7 ở giọng C trưởng), bạn có thể nối cả ba hợp âm trong cùng một vùng 4 phím (phím 7–10) mà không phải nhảy tay dọc cần đàn.',
    'Bậc ♭7 của hợp âm trước hạ xuống đúng 1 phím (nửa cung) để trở thành bậc 3 của hợp âm sau:',
    [
      'Dm7 → G7: C (♭7 của Dm7) hạ xuống B (bậc 3 của G7) trên dây 4 phím 10 → 9.',
      'G7 → Cmaj7: F (♭7 của G7) hạ xuống E (bậc 3 của Cmaj7) trên dây 3 phím 10 → 9.',
    ],
    'Chuyển qua lại giữa vòng 4 bar ii – V7 – I và từng cặp đổi hợp âm (ii7 → V7 hoặc V7 → Imaj7), rồi tập đảo chiều qua vạch bar bắt đầu từ Bậc 3 hoặc Bậc ♭7.',
  ],
  variants: {
    flow: 'ii – V7 – I (Dm7–G7–Cmaj7)',
    'ii-v': 'ii7 → V7 · Dm7 → G7',
    'v-i': 'V7 → Imaj7 · G7 → Cmaj7',
  },
  fretboardNote:
    'Trong vùng phím 7–10, các nốt của Dm7, G7 và Cmaj7 xếp chồng tại chỗ. Vòng nét đứt và đường nối tô nổi cặp chuyển guide tone ♭7 → 3 (dây 4 phím 10 → 9 cho Dm7 → G7 và dây 3 phím 10 → 9 cho G7 → Cmaj7).',
  patternNote:
    'Mỗi bar 4 nốt đen đảo chiều liên tục qua vạch bar (Lên → xuống hoặc Xuống → lên). Chọn Xuất phát từ (Bậc 3 hoặc Bậc ♭7) và chỉnh tempo.',
  backingNote:
    'Chơi trên backing jazz comping vòng ii7 – V7 – Imaj7 – Imaj7 và đổi giọng qua lại giữa C, G, F để nghe rõ từng bước chuyển ♭7 → 3.',
};
