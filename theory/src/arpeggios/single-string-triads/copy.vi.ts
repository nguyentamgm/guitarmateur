import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major và minor triad trên 1 dây (dây 1 & dây 2)',
  summary:
    'Chơi 1 – 3 – 5 và 1 – ♭3 – 5 theo chiều ngang trên một dây để nghe rõ khoảng cách nửa cung thay vì bấm vẹt theo shape.',
  howItWorks: [
    'Trên cùng một dây, mỗi phím là một nửa cung nên bạn đo thẳng quãng của hợp âm: major triad đi +4 nửa cung (1 lên 3), +3 nửa cung (3 lên 5), rồi +5 nửa cung tới quãng 8 (1).',
    'Minor triad đảo hai quãng đầu thành +3 rồi +4 nửa cung (1 lên ♭3, rồi ♭3 lên 5), tức là chỉ hạ bậc 3 xuống một phím—so sánh E (0 – 4 – 7 – 12) với Em (0 – 3 – 7 – 12) trên dây 1.',
    'Áp dụng đúng khoảng cách đó lên dây 2 từ phím 1 cho C (1 – 5 – 8 – 13) và Cm (1 – 4 – 8 – 13) để thoát khỏi thói quen chỉ bấm shape dọc.',
  ],
  variants: {
    e1: 'E · dây 1',
    em1: 'Em · dây 1',
    c2: 'C · dây 2',
    cm2: 'Cm · dây 2',
  },
  fretboardNote:
    'Chỉ gảy dây đang chọn (dây 1 hoặc dây 2); giữ năm dây còn lại im lặng. Root (1) ở cả hai đầu quãng 8 được tô xanh.',
  patternNote:
    'Chạy mượt dọc một dây, mỗi phách một nốt (1 – 3 – 5 – 1 hoặc 1 – ♭3 – 5 – 1); đổi qua lại giữa trưởng và thứ để nghe bậc 3 dịch một phím.',
  backingNote:
    'Tập trên vòng hợp âm I – IV – V – I (mặc định C – F – G – C) chỉ dùng dây 1 hoặc dây 2 để nối 1 – 3 – 5 của từng hợp âm theo chiều ngang, hoặc đổi giọng sang G, A.',
};
