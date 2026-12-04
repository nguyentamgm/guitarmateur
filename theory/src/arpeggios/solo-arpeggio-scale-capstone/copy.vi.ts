import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Solo đổi hợp âm: arpeggio làm khung, scale làm cầu nối',
  summary:
    'Tổng hợp toàn bộ cách solo trên vòng I – vi – IV – V: nhắm nốt của hợp âm ở phách mạnh (1, 3), đổi chiều mượt khi qua bar (voice leading) và dùng major pentatonic cùng major scale lấp phách yếu (2, 4).',
  howItWorks: [
    'Solo thực tế kết hợp hai lớp: arpeggio cho nốt đích rõ hòa âm ở phách mạnh (1 và 3) mỗi lần đổi hợp âm, còn scale lấp phách yếu (2 và 4) bằng các passing note liền mạch.',
    'Thay vì nhảy về root đầu mỗi bar, voice leading giúp đường nốt tự đổi chiều mượt ngay tại vạch bar để nốt cuối hợp âm này bước thẳng sang hợp âm kế tiếp.',
    'Trong cùng vùng 4 phím của giọng G trưởng (phím 2–5), G major pentatonic (1 – 2 – 3 – 5 – 6) ôm trọn I (G) và vi (Em), còn bậc 4 (C) và bậc 7 (F♯) của major scale trở thành nốt đích khi sang IV (C) và V (D).',
  ],
  variants: {
    flow: 'I – vi – IV – V (G–Em–C–D)',
    i: 'I · G (phím 2–5)',
    vi: 'vi · Em (phím 2–5)',
    iv: 'IV · C (phím 2–5)',
    v: 'V · D (phím 2–5)',
  },
  fretboardNote:
    'G major scale (phím 2–5) hiện mờ làm nền. Đổi giữa I (G), vi (Em), IV (C) và V (D) để tô sáng khung triad của từng hợp âm (root 1 xanh dương, bậc 3 hoặc ♭3 trắng, bậc 5 xám) ngay trong cùng vùng 4 phím.',
  patternNote:
    'Tám bar nốt đen qua hai lượt I – vi – IV – V: nốt của hợp âm rơi vào phách mạnh 1 và 3, passing note của scale lấp phách yếu 2 và 4. Thử Lên–xuống để nghe trọn câu solo leo lên rồi hạ xuống mượt qua từng vạch bar, hoặc chỉnh tempo.',
  backingNote:
    'Solo trên backing vòng I – vi – IV – V ở giọng G (hoặc đổi sang giọng A và C), đáp nốt đích của arpeggio vào phách mạnh và nối các lần đổi hợp âm bằng passing note của scale.',
};
