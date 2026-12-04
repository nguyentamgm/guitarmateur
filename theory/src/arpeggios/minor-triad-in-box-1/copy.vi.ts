import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Minor triad bên trong minor pentatonic box 1',
  summary:
    'Nhìn minor triad (1 – ♭3 – 5) như bộ khung 3 nốt nằm sẵn trong minor pentatonic box 1, còn bậc 4 và ♭7 đóng vai trò passing note nối giữa các nốt của hợp âm.',
  howItWorks: [
    'Minor pentatonic (1 – ♭3 – 4 – 5 – ♭7) thực chất là minor triad (1 – ♭3 – 5) ghép thêm hai passing note (bậc 4 và ♭7) làm cầu nối.',
    'Ngay trong box 1, ba bậc của triad (1, ♭3, 5) tạo thành bộ khung trên cả 6 dây, còn bậc 4 nối giữa ♭3 và 5, bậc ♭7 nối giữa 5 và 1.',
    'So sánh Am (phím 5–8), Em (dây buông, phím 0–3) và Gm (phím 3–6), rồi tập câu nhịp 4/4 đặt nốt của hợp âm vào phách mạnh (1, 3) và passing note vào phách yếu (2, 4).',
  ],
  variants: {
    am: 'Am · box 1 (phím 5–8)',
    em: 'Em · box 1 (phím 0–3)',
    gm: 'Gm · box 1 (phím 3–6)',
  },
  fretboardNote:
    'Toàn bộ minor pentatonic box 1 hiện trên 6 dây: khung minor triad (1 – ♭3 – 5) được tô đậm (root 1 màu xanh, ♭3 màu trắng, bậc 5 màu xám), còn hai bậc passing note (4 và ♭7) được làm mờ nhẹ.',
  patternNote:
    'Mỗi bar 4 nốt đen nhịp 4/4: nốt của hợp âm (1, ♭3, 5) rơi vào phách mạnh (1, 3) và nốt pentatonic (4, ♭7) làm cầu nối ở phách yếu (2, 4). Đổi giữa Lên, Xuống hoặc Lên–xuống và chỉnh tempo.',
  backingNote:
    'Solo trên rock/blues minor vamp (i – iv, mặc định Am Am Dm Dm) và đổi giọng giữa Am, Em, Gm. Câu đã viết rải hợp âm i, nên khớp ngay ở bar 1–2. Khi tới iv (bar 3–4), vẫn ở box 1 nhưng đặt bậc 4 và bậc 1 của box vào phách 1 và 3: đó là root và bậc 5 của iv (D và A trên Dm).',
};
