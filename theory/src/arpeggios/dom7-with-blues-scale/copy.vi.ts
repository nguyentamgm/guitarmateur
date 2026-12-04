import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Kết hợp dominant 7 arpeggio và minor blues scale',
  summary:
    'Trộn độ bụi của minor blues box 1 (1 – ♭3 – 4 – ♭5 – 5 – ♭7) với bậc 3 trưởng và bậc ♭7 của từng hợp âm dominant 7 qua vòng I7 – IV7 – V7.',
  howItWorks: [
    'Chất blues mượt mà đến từ việc ghép hai nguồn: minor blues scale (1 – ♭3 – 4 – ♭5 – 5 – ♭7) tạo độ bụi, còn bậc 3 trưởng của dominant 7 arpeggio (1 – 3 – 5 – ♭7) làm rõ từng lần đổi hợp âm.',
    'Ngay trong A minor blues box 1 (phím 5–8), lướt qua ♭5 → 5 (E♭ → E) và ♭3 → 3 (C → C♯) giúp nổi bật bậc 3 trưởng và bậc ♭7 (G) của A7 mà không phải rời vùng 4 phím.',
    'Khi sang IV7 (D7) và V7 (E7), nốt ♭3 của giọng (C) trở thành bậc ♭7 của D7 ngay cạnh bậc 3 (F♯ ở phím 7), còn bậc 4 của giọng (D) trở thành bậc ♭7 của E7 ngay cạnh bậc 3 (G♯ ở phím 6).',
  ],
  variants: {
    flow: 'I7 – IV7 – V7 – I7 (A7–D7–E7–A7)',
    i7: 'I7 · A7 (phím 5–8)',
    iv7: 'IV7 · D7 (phím 5–8)',
    v7: 'V7 · E7 (phím 5–8)',
  },
  fretboardNote:
    'Minor blues box 1 (1 – ♭3 – 4 – ♭5 – 5 – ♭7) hiện mờ làm nền. Đổi giữa I7 (A7), IV7 (D7) và V7 (E7) để tô sáng root 1 (xanh dương), bậc 3 (trắng), bậc 5 (xám) và bậc ♭7 (vàng hổ phách) ngay trong cùng 4 phím.',
  patternNote:
    'Các bar nốt móc đơn lướt qua ♭5 → 5 và ♭3 → 3 rồi đáp vào arpeggio của I7, IV7 và V7 ngay trong box. Đổi giữa Shuffle hoặc 4/4 thẳng, chọn Lên, Xuống hoặc Lên–xuống và chỉnh tempo.',
  backingNote:
    'Solo trên 12-bar blues shuffle ở giọng A (hoặc đổi sang giọng E và G). Tab I7 – IV7 – V7 – I7 chỉ là bản phác 4 bar, không phải trọn vòng 12-bar, nên chơi liền một mạch thì câu IV7 rơi vào bar 2 trong lúc backing vẫn ở I7. Thay vào đó, chơi các câu của từng hợp âm theo đúng thứ tự backing: I7 I7 I7 I7 | IV7 IV7 I7 I7 | V7 IV7 I7 I7. Tức là I7 bốn lần, IV7 hai lần, I7 hai lần, rồi V7, IV7 và I7 hai lần.',
};
