import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Minor triad 2 quãng 8 — E shape (khớp minor pentatonic box 1)',
  summary:
    'Nối hai quãng 8 của minor triad (1 – ♭3 – 5) từ root dây 6 theo E minor shape, nằm gọn bên trong minor pentatonic box 1.',
  howItWorks: [
    'Bắt đầu từ root trên dây 6, E minor shape giữ nguyên ba điểm root quãng 8 như E major shape: dây 6, dây 4 tiến 2 phím và dây 1 cùng phím với dây 6.',
    'Hạ bậc 3 xuống nửa cung để tạo công thức 1 – ♭3 – 5 – 1 – ♭3 – 5 – 1: bậc ♭3 nằm cách root 3 phím trên dây 6 và thẳng ngay phím root trên dây 3, nên toàn bộ arpeggio nằm gọn trong minor pentatonic box 1 (cùng bậc 4 và ♭7 làm nền mờ xung quanh).',
    'Ở giọng A thứ tại phím 5 (A – C – E), bạn chạy (5, 8) – 7 – 7 – 5 – 5 – 5 từ dây 6 lên dây 1, rồi dịch cùng shape này về phím 0 cho Em hoặc phím 3 cho Gm (G – B♭ – D).',
  ],
  variants: {
    am: 'Am (phím 5)',
    em: 'Em (phím 0)',
    gm: 'Gm (phím 3)',
  },
  fretboardNote:
    'Cả 7 nốt của arpeggio nằm gọn trong khung minor pentatonic box 1: root (1) tô xanh, bậc ♭3 tô trắng, bậc 5 tô xám, còn các nốt scale còn lại trong box 1 (bậc 4 và ♭7) hiện mờ để đối chiếu.',
  patternNote:
    'Rải đều qua 6 dây, mỗi phách một nốt, với hướng Lên, Xuống và Lên–xuống; giữ hai nốt trên dây 6 và thế bấm thẳng hàng trên các dây 3, 2, 1 thật sạch tiếng.',
  backingNote:
    'Tập trên vòng hợp âm thứ i – iv – v – i (mặc định Am – Dm – Em – Am) và đổi giữa các giọng Am, Em, Gm để ghép E-shape arpeggio ngay trong box 1 của từng giọng.',
};
