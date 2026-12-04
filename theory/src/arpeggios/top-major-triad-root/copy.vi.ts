import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major triad — thế root (1–3–5) trên 3 dây 1–2–3',
  summary:
    'Rút gọn thế bấm A-shape barre xuống 3 dây mảnh nhất để di chuyển triad trưởng 1 – 3 – 5 khắp cần đàn.',
  howItWorks: [
    'Chỉ giữ lại 3 dây 3, 2, 1 của hợp âm chặn A-shape (C ở phím 3: x-3-5-5-5-3): dây 3 giữ root (1), dây 2 giữ bậc 3 trưởng (3) và dây 1 giữ bậc 5 (5).',
    'Ở phím 5 là C trưởng (C – E – G) với thế bấm 5 – 5 – 3 trên các dây 3 – 2 – 1; trượt nguyên shape sang phím 7 sẽ ra D và phím 12 sẽ ra G.',
    'Nhờ root nằm ngay trên dây 3, chỉ cần tìm đúng root trên dây G là bạn đặt được triad 3 nốt gọn nhẹ này lên mọi vòng hợp âm.',
  ],
  variants: {
    c: 'C (phím 5)',
    d: 'D (phím 7)',
    g: 'G (phím 12)',
    a: 'A (phím 2)',
  },
  fretboardNote:
    'Triad này chỉ dùng 3 dây 3 – 2 – 1; tránh gảy dây 6, 5, 4. Root (1) tô xanh ở dây 3, bậc 3 tô trắng ở dây 2 và bậc 5 tô xám ở dây 1.',
  patternNote:
    'Rải đều qua 3 dây 3 – 2 – 1 (Lên, Xuống, Lên–xuống), giữ 3 dây trầm im lặng rồi đổi biến thể để tập cùng một shape ở phím 5, 7, 12 và 2.',
  backingNote:
    'Tập cùng vòng hợp âm I – IV – V – I (mặc định G – C – D – G) và dịch đúng một shape này theo vị trí root của từng hợp âm trên dây 3.',
};
