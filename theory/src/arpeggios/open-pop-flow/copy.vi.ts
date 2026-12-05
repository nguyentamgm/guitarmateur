import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Nối vòng G – C – D – Em (I–IV–V–vi) bằng rải dây',
  summary:
    'Nối bốn open chord quen thuộc thành một vòng 4 bar liền mạch bằng cách đánh đúng dây root ở phách 1.',
  howItWorks: [
    'Trong giọng G trưởng, vòng I – IV – V – vi gồm G – C – D – Em. Mỗi hợp âm có root nằm trên một dây trầm khác nhau: dây 6 cho G, dây 5 cho C, dây 4 cho D và dây 6 buông cho Em.',
    'Gảy rõ dây root ở phách 1 giúp người nghe nhận ra ngay lần đổi hợp âm trước khi các dây trên hoàn thiện triad.',
    'Chuyển giữa mẫu nối 4 bar và từng hợp âm riêng bên dưới để kiểm tra thế bấm tay trái và dây bass tay phải.',
  ],
  variants: {
    flow: 'G–C–D–Em (4 bar)',
    g: 'G (I)',
    c: 'C (IV)',
    d: 'D (V)',
    em: 'Em (vi)',
  },
  fretboardNote:
    'Chọn từng hợp âm để xem open chord và dây bị chặn (×). Để ý root nằm trên dây 6 (G, Em), dây 5 (C) hay dây 4 (D).',
  patternNote:
    'Bốn bar nhịp 4/4, mỗi bar một hợp âm. Với Lên hoặc Lên–xuống, phách 1 rơi vào root ở dây trầm: dây 6 → 5 → 4 → 6 khi đổi hợp âm. Với Xuống, mỗi bar mở đầu ở nốt cao nhất và chạm root ở dây trầm sau cùng.',
  backingNote:
    'Rải vòng I – IV – V – vi ở giọng G (G – C – D – Em) trên backing, hoặc đổi sang giọng C và D để nghe cùng vòng hợp âm ở giọng khác.',
};
