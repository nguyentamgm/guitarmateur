import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: '12-bar blues với I7 – IV7 – V7 arpeggio',
  summary:
    'Đặt cả I7, IV7 và V7 vào cùng một vùng phím bằng cách ghép E shape cho I7 với A shape cho IV7 và V7 xuyên suốt vòng 12-bar blues.',
  howItWorks: [
    'Trong vòng 12-bar blues giọng A (A7 – D7 – E7), nếu chỉ dùng E shape thì tay trái phải nhảy từ phím 5 lên phím 10 và 12. Đổi IV7 và V7 sang A shape giữ cả ba root ngay quanh phím 5:',
    [
      'I7 (A7): E shape, root ở dây 6 phím 5.',
      'IV7 (D7): A shape, root ở dây 5 phím 5.',
      'V7 (E7): A shape dịch lên 2 phím, root ở dây 5 phím 7.',
    ],
    'Mỗi hợp âm đều dùng công thức dominant 7 (1 – 3 – 5 – ♭7), nên bậc 3 và ♭7 đổi chỗ mượt qua từng lần đổi hợp âm:',
    [
      'A7 → D7: bậc 3 của A7 (C♯, dây 3 phím 6) hạ nửa cung thành ♭7 của D7 (C, phím 5), còn ♭7 của A7 (G, dây 2 phím 8) hạ nửa cung thành bậc 3 của D7 (F♯, phím 7).',
      'D7 → E7: dịch nguyên A shape lên 2 phím đặt ♭7 của E7 (D) ở dây 3 phím 7 và bậc 3 (G♯) ở dây 2 phím 9 rồi resolve về lại A7.',
    ],
  ],
  variants: {
    blues: '12-bar (A7–D7–E7)',
    i7: 'A7 · I7 (E shape)',
    iv7: 'D7 · IV7 (A shape)',
    v7: 'E7 · V7 (A shape)',
  },
  fretboardNote:
    'Chuyển lần lượt qua A7 (I7), D7 (IV7) và E7 (V7) trên cùng một vùng cần đàn để nhìn rõ sự dịch chuyển của bậc 3 (trắng) và ♭7 (vàng cam) trên dây 3 và dây 2.',
  patternNote:
    'Tab 12-bar chơi tám nốt móc đơn mỗi bar (1 – 3 – 5 – ♭7 – 1 – 3 – 5 – ♭7) theo nhịp Shuffle, tự chuyển shape khi vào IV7 (bar 5–6 và 10) và V7 (bar 9). Tập theo hướng Lên, Xuống hoặc Lên–xuống và chỉnh tempo theo tay.',
  backingNote:
    'Áp dụng ba arpeggio I7, IV7 và V7 trên backing 12-bar blues shuffle ở giọng A, hoặc đổi sang giọng E và G.',
};
