import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Major triad trong major pentatonic trên vòng I – V – vi – IV',
  summary:
    'Ghép khung major triad (1 – 3 – 5) với major pentatonic (1 – 2 – 3 – 5 – 6): đặt nốt của hợp âm vào phách mạnh 1 và 3, còn bậc 2 và 6 làm passing note nối mượt vòng I – V – vi – IV.',
  howItWorks: [
    'Major pentatonic (1 – 2 – 3 – 5 – 6) thực chất là major triad (1 – 3 – 5) ghép thêm hai passing note (bậc 2 và 6) nằm xen kẽ.',
    'Khi đặt nốt của hợp âm vào phách mạnh (1 và 3) và dùng bậc 2, 6 ở phách yếu (2 và 4), câu đàn vừa bám rõ hòa âm vừa nối mượt qua I, V, vi và IV.',
    'Ngay trong khung 4 phím của giọng G trưởng (phím 2–5), I (G) và vi (Em) nằm gọn trong box pentatonic, còn V (D) bổ sung bậc 3 (F♯) và IV (C) bổ sung root (C) ngay tại chỗ.',
  ],
  variants: {
    flow: 'I – V – vi – IV (G–D–Em–C)',
    i: 'I · G (phím 2–5)',
    v: 'V · D (phím 2–5)',
    vi: 'vi · Em (phím 2–5)',
    iv: 'IV · C (phím 2–5)',
  },
  fretboardNote:
    'Khung major pentatonic E-shape (phím 2–5) hiện mờ làm nền. Đổi giữa vòng I – V – vi – IV và từng hợp âm để tô sáng khung 1 – 3 – 5 (1 – ♭3 – 5 ở vi) ngay trong cùng vùng 4 phím.',
  patternNote:
    'Bốn bar nhịp 4/4 qua vòng I – V – vi – IV, mỗi bar 4 nốt đen: nốt đích của hợp âm rơi vào phách mạnh (1, 3) và bậc 2, 6 nối ở phách yếu (2, 4). Đổi Lên, Xuống hoặc Lên–xuống và chỉnh tempo.',
  backingNote:
    'Solo trên pop backing vòng I – V – vi – IV (mặc định G – D – Em – C) và đổi giọng giữa G, C, D, nhắm các phách mạnh vào khung 1 – 3 – 5 của từng hợp âm ngay trong box major pentatonic.',
};
