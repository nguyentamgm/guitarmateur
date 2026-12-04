import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major triad 2 quãng 8 — E shape (root dây 6)',
  summary:
    'Nối hai quãng 8 của major triad (1 – 3 – 5) dọc cả 6 dây theo E shape, bám theo ba điểm root quen thuộc từ shape quãng 8.',
  howItWorks: [
    'Từ root trên dây 6, bạn đã có sẵn ba điểm root của E shape: dây 6, dây 4 tiến 2 phím và dây 1 cùng phím với dây 6 (cách đúng 2 quãng 8).',
    'Hợp âm chặn E shape đặt sẵn khung 1 – 5 – 1 – 3 – 5 – 1 trên 6 dây; chỉ cần thêm bậc 3 thấp nằm lùi 1 phím trên dây 5 là đủ hai quãng 8 1 – 3 – 5 – 1 – 3 – 5 – 1.',
    'Với G trưởng ở phím 3 (G – B – D), bạn chạy lần lượt 3 – (2, 5) – 5 – 4 – 3 – 3 từ dây 6 lên dây 1, rồi trượt nguyên shape sang phím 5 cho A hoặc phím 8 cho C.',
  ],
  variants: {
    g: 'G (phím 3)',
    a: 'A (phím 5)',
    c: 'C (phím 8)',
  },
  fretboardNote:
    'Cả 6 dây đều vang trong khung 4 phím của E shape. Root (1) tô xanh trên dây 6, 4 và 1; bậc 3 tô trắng và bậc 5 tô xám.',
  patternNote:
    'Rải đều qua đủ 6 dây theo hướng Lên, Xuống và Lên–xuống; giữ phách thật đều khi chuyển từ dây 5 (hai nốt) sang dây 4 và qua cặp dây G–B.',
  backingNote:
    'Áp dụng trên vòng hợp âm I – IV – V – I (mặc định G – C – D – G) và đổi qua lại các giọng G, A, C để tập dịch cả E shape theo root trên dây 6.',
};
