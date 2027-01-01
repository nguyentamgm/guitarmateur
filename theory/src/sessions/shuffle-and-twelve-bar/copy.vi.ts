import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Shuffle và 12-bar blues',
  summary: 'Nghe nhịp dài–ngắn của shuffle và đếm trọn một vòng blues giọng A.',
  goal: 'Giữ phách đều khi chơi shuffle và đoán trước chỗ đổi hợp âm trong 12-bar blues.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: ['Một bar nhịp 4/4 có bốn phách.', 'Ở giọng A, I, IV và V có root lần lượt là A, D và E.'],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Gõ chân bốn phách đều khi nghe. Cả hai kiểu đều có hai nốt mỗi phách: để ý xem nốt thứ hai rơi đúng giữa hai lần gõ chân hay đến muộn hơn.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Chia mỗi phách thành ba phần bằng nhau và đếm “1 trip-let, 2 trip-let”. Đó là một triplet mỗi phách. Khi chơi shuffle, gảy vào số đếm và tiếng “let” để nốt thứ hai rơi vào vị trí hai phần ba của phách, trong khi chân vẫn gõ đều vào các số đếm.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Giữ giọng A và hạ Tempo nếu 84 BPM thấy nhanh. Đếm ba hàng, mỗi hàng bốn bar (1–4, 5–8, 9–12). Quạt một lần vào phách 1 mỗi bar, dùng phách 2–4 để đếm và chuẩn bị thế bấm kế tiếp: nói “tới D7” ở phách 4 của bar 4, “tới E7” trước bar 9 và “tới D7” trước bar 10.',
        'Đặt mục tiêu chơi gọn hai vòng 12 bar liên tiếp ở giọng A mà không lỡ phách 1 của lần đổi hợp âm nào. Ở lượt tiếp theo, thử quạt cả bốn phách mỗi bar hoặc chuyển sang giọng E, G hay D.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Đếm trọn 12 bar bằng tai, thử bấm A7, D7 hoặc E7 trên đàn để dò ba bar còn trống ở bar 5, 9 và 10 rồi mới chọn số La Mã và bấm Kiểm tra.',
        'Sau khi đúng cả ba chỗ, quay lại sơ đồ 12 bar ở phần Hiểu. Lần lượt bật Quick change (đưa D7 vào bar 2) rồi Turnaround (đặt E7 ở bar 12) và chơi thử một vòng với từng công tắc để nghe lực kéo về bar 1 đổi ra sao.',
      ],
    },
  },
  blocks: {
    feel: {
      intro:
        'Nghe thử Straight và Shuffle ở mục Nghe mẫu trước rồi bấm Bắt đầu. Tiếng click giữ phách đều còn riff gảy luân phiên hai nốt; đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu.',
      ask: 'Các nốt móc đơn vừa rồi là straight hay shuffle?',
      answers: { straight: 'Straight', shuffle: 'Shuffle' },
      right: 'Đúng. Bạn vừa nghe {answer}.',
      wrong: 'Đó là {answer}. Nghe {other} trước, rồi nghe lại {answer}.',
    },
    shuffle: {
      intro:
        'Bấm Phát rồi chuyển qua lại giữa Shuffle và Thẳng. Nhìn nốt thứ hai dịch chuyển trên lưới trong khi các số đếm vẫn đứng yên. Chơi thử cả hai kiểu trên dây A buông (dây 5).',
    },
    form: {
      intro:
        'Giữ giọng A và tắt cả hai công tắc để nghe dạng chuẩn: bốn bar A7 (I7), hai bar D7 (IV7), hai bar A7, rồi E7 (V7), D7 và hai bar A7. Dù mang cấu tạo dominant 7, A7 vẫn nghe như điểm nghỉ của vòng. Quick change đưa D7 vào bar 2; Turnaround đặt E7 ở bar 12.',
    },
    open: {
      intro:
        'Hợp âm dominant 7 thêm ♭7 vào triad trưởng. Xem và nghe A7, D7 và E7 cho giọng A (cùng G7, C7 và B7 cho các giọng khác ở phần Chơi). Bấm Cùng lúc để nghe, rồi bấm So với A (hoặc D, E) để đối chiếu với triad và nghe tác dụng của ♭7.',
    },
    backing: {
      intro:
        'Bấm Phát và nhìn bar đang sáng để kiểm tra mình đang đếm tới đâu. Tập chắc ở giọng A trước khi thử E, G hoặc D.',
    },
    chorus: {
      intro:
        'Bấm Bắt đầu. App phát đủ 12 bar rồi mới hiện các nút chọn cho bar 5, 9 và 10. Có thể hạ Tempo hoặc bấm Nghe lại nếu cần, và bấm vào từng số La Mã để nghe thử hợp âm trước khi bấm Kiểm tra.',
      ask: 'Hợp âm nào điền vào mỗi bar còn trống?',
      allRight:
        'Bạn tìm đúng cả ba chỗ đổi hợp âm. Phát lại cả vòng và gọi tên hợp âm mới trước một phách.',
      someWrong:
        'Lưới đã hiện đủ hợp âm. Bấm Nghe lại và nghe kỹ những bar khác với lựa chọn của bạn.',
    },
  },
  check: [
    {
      question: 'Nốt móc đơn thứ hai rơi vào đâu khi chơi triplet shuffle?',
      options: ['Giữa phách', 'Hai phần ba của phách', 'Đúng phách kế tiếp'],
      why: 'Khi chơi shuffle, bạn gảy ở phần thứ nhất và thứ ba của triplet.',
    },
    {
      question: 'Trong vòng blues chuẩn giọng A, hợp âm nào mở đầu bar 5 và bar 9?',
      options: ['D7 rồi E7', 'E7 rồi D7', 'A7 rồi D7'],
      why: 'Bar 5 chuyển sang IV7 (D7). Bar 9 chuyển sang V7 (E7).',
    },
    {
      question: 'Hợp âm dominant 7 thêm bậc nào vào triad trưởng?',
      options: ['3', '7', '♭7'],
      why: 'Công thức dominant 7 gồm 1, 3, 5 và ♭7.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được nốt móc đơn straight và shuffle.',
    'Tôi chơi được nốt móc đơn kiểu shuffle trong khi chân vẫn gõ bốn phách đều.',
    'Tôi đếm đủ 12 bar ở giọng A và vào đúng D7, E7, D7 trên phách 1 của bar 5, 9, 10.',
  ],
};
