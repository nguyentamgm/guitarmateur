import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Dominant 7 arpeggio — 1 quãng 8 (1–3–5–♭7)',
  summary:
    'Thêm bậc ♭7 cách root cao một cung về phía thấp để mở rộng major triad thành dominant 7 arpeggio 4 nốt có sức hút mạnh về root.',
  howItWorks: [
    'Hợp âm dominant 7 mở rộng major triad (1 – 3 – 5) lên 4 nốt bằng cách thêm bậc ♭7: 1 – 3 – 5 – ♭7. Ở A7, nốt G được thêm vào triad A – C♯ – E.',
    'So sánh trực tiếp A7 với A triad ngay ở nút chọn mẫu: triad đứng yên và êm, còn bậc ♭7 tạo độ căng với bậc 3 nên tạo sức hút rõ rệt quay về root (và trong vòng hợp âm, V7 kéo thẳng về I).',
    'Trên cần đàn, bậc ♭7 luôn nằm cách root quãng 8 đúng 2 phím (1 cung) về phía thấp trên dây 4, nên chỉ cần thấy root là bạn định vị được ngay nốt ♭7.',
  ],
  variants: {
    a7: 'A7 (phím 5)',
    a: 'A triad (so sánh)',
    e7: 'E7 (dây buông)',
    g7: 'G7 (phím 3)',
    d7: 'D7 (phím 10)',
  },
  fretboardNote:
    'Root (1) tô xanh trên dây 6 và dây 4, còn bậc ♭7 tô vàng cam nằm cách root trên dây 4 đúng 2 phím (1 cung) về phía thấp; bậc 3 tô trắng và bậc 5 tô xám. Chuyển sang A triad để so sánh trực tiếp với triad 3 nốt.',
  patternNote:
    'Chạy mẫu 1 quãng 8 (1 – 3 – 5 – ♭7 – 1) theo hướng Lên, Xuống hoặc Lên–xuống bằng nốt móc đơn, hai nốt mỗi phách, thẳng hoặc Shuffle, chỉnh tempo để từng nốt vang đều.',
  backingNote:
    'Áp dụng trên vòng blues shuffle I7 – IV7 – V7 – I7 (mặc định A7 – D7 – E7 – A7) và đổi qua lại giữa các giọng A, E, G, D.',
};
