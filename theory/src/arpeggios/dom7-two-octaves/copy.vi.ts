import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Dominant 7 arpeggio — 2 quãng 8 (E shape và A shape)',
  summary:
    'Kéo dài dominant 7 arpeggio (1 – 3 – 5 – ♭7) lên đủ hai quãng 8 theo E shape (root dây 6) và A shape (root dây 5) để phủ toàn bộ bề rộng cần đàn tại một vị trí.',
  howItWorks: [
    'Mở rộng dominant 7 arpeggio từ 1 quãng 8 lên 2 quãng 8 là ghép nối tiếp hai vòng 1 – 3 – 5 – ♭7 thành 9 nốt: 1 – 3 – 5 – ♭7 – 1 – 3 – 5 – ♭7 – 1.',
    'Ở E shape (root dây 6), quãng 8 dưới đi qua dây 6–4 như mẫu 1 quãng 8, rồi quãng 8 trên đi tiếp qua dây 4–1 với nốt ♭7 thứ hai nằm cao hơn phím root 3 phím trên dây 2 và kết thúc ở root trên dây 1.',
    'Ở A shape (root dây 5), arpeggio trải trên dây 5–1 (dây 6 tắt tiếng): bậc 1 và bậc 3 nằm trên dây 5, nốt ♭7 đầu tiên nằm thẳng phím root trên dây 3, và quãng 8 trên khép lại bằng chuỗi 5 – ♭7 – 1 trên dây 1.',
  ],
  variants: {
    'a7-e': 'A7 · E shape (phím 5)',
    'd7-a': 'D7 · A shape (phím 5)',
    'g7-e': 'G7 · E shape (phím 3)',
    'a7-a': 'A7 · A shape (phím 12)',
  },
  fretboardNote:
    'Root (1) tô xanh ở cả ba điểm quãng 8, bậc 3 tô trắng, bậc 5 tô xám và cả hai nốt ♭7 tô vàng cam. Chuyển giữa A7 · E shape và D7 · A shape để thấy I7 và IV7 nằm chung ngay vùng phím 5.',
  patternNote:
    'Chạy đủ 9 nốt qua 2 quãng 8 (Lên, Xuống hoặc Lên–xuống) theo nốt móc đơn, hai nốt mỗi phách, thẳng hoặc Shuffle, chỉnh tempo để giữ đều khi chuyển dây và vươn ngón trên dây 1.',
  backingNote:
    'Áp dụng cả hai shape 2 quãng 8 trên shuffle backing hợp âm dominant 7 (mặc định A7 – D7 – E7 – A7) và đổi qua lại giữa các giọng A, G, D.',
};
