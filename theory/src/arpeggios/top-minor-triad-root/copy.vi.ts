import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Minor triad — thế root (1–♭3–5) trên 3 dây 1–2–3',
  summary:
    'Hạ bậc 3 của triad trưởng trên 3 dây mảnh xuống một phím để có ngay minor triad 1 – ♭3 – 5 di chuyển khắp cần đàn.',
  howItWorks: [
    'Từ major triad trên 3 dây 3, 2, 1 (1 – 3 – 5), chỉ cần lùi nốt ở dây 2 xuống một phím (nửa cung) để đổi bậc 3 (3) thành bậc ♭3.',
    'Ở phím 5 là Cm (C – E♭ – G) với thế bấm 5 – 4 – 3 trên các dây 3 – 2 – 1; trượt nguyên shape bậc thang chéo này sang phím 7 cho Dm, phím 9 cho Em hoặc phím 2 (2 – 1 – 0) cho Am.',
    'Vì root (1) vẫn nằm trên dây 3, chỉ cần tìm đúng root của hợp âm trên dây G là bạn đặt được minor triad gọn nhẹ này.',
  ],
  variants: {
    cm: 'Cm (phím 5)',
    dm: 'Dm (phím 7)',
    em: 'Em (phím 9)',
    am: 'Am (phím 2)',
  },
  fretboardNote:
    'Chỉ gảy 3 dây 3 – 2 – 1; giữ 3 dây 6, 5, 4 im lặng. Root (1) tô xanh ở dây 3, bậc ♭3 tô trắng ở dây 2 và bậc 5 tô xám ở dây 1.',
  patternNote:
    'Rải đều qua 3 dây 3 – 2 – 1 (Lên, Xuống, Lên–xuống), giữ 3 dây trầm im lặng rồi đổi biến thể để tập cùng một shape ở phím 5, 7, 9 và 2.',
  backingNote:
    'Tập cùng vòng hợp âm i – iv – v – i (mặc định Am – Dm – Em – Am) và dịch đúng một shape minor triad này theo vị trí root của từng hợp âm trên dây 3.',
};
