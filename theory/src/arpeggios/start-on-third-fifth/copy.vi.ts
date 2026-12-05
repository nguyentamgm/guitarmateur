import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Đổi nốt xuất phát: bắt đầu từ bậc 3 và bậc 5',
  summary:
    'Thoát khỏi thói quen câu nào cũng mở đầu ở root: bắt đầu arpeggio từ bậc 3 (hoặc ♭3) và bậc 5 để câu solo tự nhiên hơn.',
  howItWorks: [
    'Nếu câu nào cũng bắt đầu ở root (1), câu đàn dễ nghe như một bài tập ngón hơn là giai điệu.',
    'Mở đầu arpeggio từ bậc 3 (hoặc ♭3 ở hợp âm thứ) đưa ngay màu sắc rõ nhất của hợp âm lên đầu câu; bắt đầu từ bậc 5 tạo đường nét thoáng và tự nhiên.',
    'So sánh G trưởng (1 – 3 – 5) với Am nằm gọn trong box 1 (1 – ♭3 – 5) cùng C trưởng, rồi đổi nốt xuất phát giữa Root (1), Bậc 3 và Bậc 5.',
  ],
  variants: {
    'g-e': 'G · E shape (phím 2–5)',
    'am-box1': 'Am · box 1 (phím 5–8)',
    'c-e': 'C · E shape (phím 7–10)',
  },
  fretboardNote:
    'Toàn bộ nốt của hợp âm trong thế tay sáng trên nền box pentatonic mờ. Root (1) tô xanh, bậc 3 hoặc ♭3 tô trắng, bậc 5 tô xám; khi chọn xuất phát từ bậc 3 hoặc bậc 5 ở dưới, các nốt đó chuyển màu vàng cam.',
  patternNote:
    'Chọn nút Xuất phát từ (Root (1), Bậc 3 hoặc Bậc 5) rồi ghép với Lên, Xuống hoặc Lên–xuống, chơi đều bằng nốt móc đơn. Hướng Lên bắt đầu từ nốt thấp nhất của bậc đã chọn trong thế tay; hướng Xuống bắt đầu từ nốt cao nhất của bậc đó rồi đi xuống dần.',
  backingNote:
    'Bật vòng hợp âm pop/rock I – V – vi – IV (mặc định G – D – Em – C) và đổi giọng qua G, C. Chọn Am sẽ ra một vòng thứ khác: i – v – VI – iv (Am – Em – F – Dm). Ở giọng nào cũng thử mở đầu câu từ bậc 3 hoặc bậc 5 của từng hợp âm.',
};
