import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Triad 2 quãng 8 — A shape và C shape (root dây 5)',
  summary:
    'Chơi major và minor triad 2 quãng 8 xuất phát từ root trên dây 5 theo A shape và C shape để không bị lệ thuộc vào mỗi dây 6.',
  howItWorks: [
    'Đặt root trên dây 5 mở ra hai cách chạy triad 2 quãng 8 di động: A shape vươn lên phía trên phím root, còn C shape với lùi về phía sau phím root.',
    'Từ thế hợp âm chặn A shape (1 – 5 – 1 – 3/♭3 – 5 trên các dây 5–1), thêm bậc 3 hoặc ♭3 thấp ngay trên dây 5 và root cao hơn 5 phím trên dây 1 là đủ hai quãng 8.',
    'C shape cũng xuất phát từ root dây 5 nhưng đi qua các dây 4, 3, 2 ở phía sau phím root rồi mới vươn lên root quãng 8 thứ hai trên dây 1 (1 – 3/♭3 – 5 – 1 – 3/♭3 – 5 – 1). Root trên cùng này nằm cao hơn root dây 5 năm phím (phím 10 với D, phím 17 với Am), ngoài thế tay: bấm phần còn lại của shape phía sau phím root, chuyển thế tay lên cho nốt cuối, rồi chuyển về khi đi xuống.',
  ],
  variants: {
    'c-a': 'C · A shape (phím 3)',
    'd-c': 'D · C shape (phím 5)',
    'dm-a': 'Dm · A shape (phím 5)',
    'am-c': 'Am · C shape (phím 12)',
  },
  fretboardNote:
    'Cả 7 nốt trải trên 5 dây từ dây 5 đến dây 1 (dây 6 tắt tiếng). Root (1) tô xanh trên dây 5, dây 3 (A shape) hoặc dây 2 (C shape) và dây 1; bậc 3 / ♭3 tô trắng và bậc 5 tô xám.',
  patternNote:
    'Chạy mẫu 5 dây thật đều theo hướng Lên, Xuống hoặc Lên–xuống với tempo tùy chỉnh; để ý D (C shape) và Dm (A shape) đều bắt đầu ở dây 5 phím 5 và kết thúc ở dây 1 phím 10.',
  backingNote:
    'Áp dụng trên vòng hợp âm I – IV – V – I (C, D) và i – iv – v – i (Am, Dm), đổi qua lại giữa các giọng C, D, Am, Dm để nối A shape và C shape từ root dây 5.',
};
