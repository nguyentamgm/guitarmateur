import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major 7 và minor 7 arpeggio (1–3–5–7 và 1–♭3–5–♭7)',
  summary:
    'Hoàn thiện bộ ba hợp âm 7 cơ bản: kết hợp major 7 êm dịu (1 – 3 – 5 – 7) và minor 7 trầm ấm (1 – ♭3 – 5 – ♭7) ở E shape và A shape.',
  howItWorks: [
    'Cùng với dominant 7, hai hợp âm 7 này hoàn thiện bộ ba hợp âm 7 cơ bản: major 7 (1 – 3 – 5 – 7, ví dụ Cmaj7: C – E – G – B) đặt bậc 7 cách root nửa cung về phía thấp nên có màu êm dịu.',
    'Minor 7 (1 – ♭3 – 5 – ♭7, ví dụ Cm7: C – E♭ – G – B♭ hoặc Am7: A – C – E – G) hạ cả bậc 3 và bậc 7 xuống nửa cung để cho màu trầm ấm, khớp tự nhiên với minor pentatonic.',
    'Chuyển qua lại giữa Cmaj7 và Cm7 ở phím 8: mọi bậc 3 và bậc 7 hạ nửa cung. Trên dây 4 và dây 3, đó là lùi một phím trên cùng dây; còn ♭3 thấp và ♭7 cao chuyển sang phím 11 trên dây 6 và dây 2 để tay vẫn ở phím 8. Sau đó xem Am7 nằm gọn trong A minor pentatonic box 1 cùng A shape root dây 5 của Cmaj7 và Dm7.',
  ],
  variants: {
    'cmaj7-e': 'Cmaj7 · E shape (phím 8)',
    'cm7-e': 'Cm7 · E shape (phím 8)',
    'am7-e': 'Am7 · E shape (box 1)',
    'cmaj7-a': 'Cmaj7 · A shape (phím 3)',
    'dm7-a': 'Dm7 · A shape (phím 5)',
  },
  fretboardNote:
    'Root (1) tô xanh, bậc 3 hoặc ♭3 tô trắng, bậc 5 tô xám, còn bậc 7 hoặc ♭7 tô vàng cam (bậc 7 nằm cách root 1 phím, bậc ♭7 cách root 2 phím). Ở Am7, các nốt còn lại trong box 1 hiện mờ để đối chiếu.',
  patternNote:
    'Chạy từng mẫu arpeggio 2 quãng 8 theo hướng Lên, Xuống hoặc Lên–xuống bằng nốt móc đơn đều, hai nốt mỗi phách, chỉnh tempo để bước lên root (nửa cung từ bậc 7 ở maj7, một cung từ ♭7 ở m7) và các lần chuyển dây vang đều.',
  backingNote:
    'Áp dụng trên backing ii7 – V7 – Imaj7 – Imaj7 (mặc định Dm7 – G7 – Cmaj7 – Cmaj7) và đổi qua lại giữa các giọng C, G, F.',
};
