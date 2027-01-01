import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Ba phách trong một bar',
  summary: 'Làm quen với nhịp 3/4: phân biệt nhịp 3 và nhịp 4 bằng tai, quạt điệu waltz và tìm hợp âm cho hai bài hát.',
  goal: 'Sau buổi học này bạn có thể nghe ra một bài hát đếm theo nhịp 3 hay nhịp 4, quạt nhịp 3 và tìm hợp âm cho hai bài hát nhịp 3.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Phách, bar, phách 1 là phách mạnh.',
    'Hợp âm đổi ở phách 1.',
    'Thử hợp âm I, rồi đến V, rồi đến IV.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Có bài hát đếm theo nhịp 4 (1 2 3 4), có bài đếm theo nhịp 3 (1 2 3), như điệu waltz.',
        'Phách 1 có tiếng click cao hơn các phách còn lại. Đếm to từ mỗi tiếng click cao để nghe xem tiếng click cao tiếp theo đến sau 3 phách hay 4 phách.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Time signature cho biết mỗi bar có bao nhiêu phách (số trên) và độ dài nốt nào làm một phách (số 4 bên dưới là nốt đen, cùng độ dài một phách ở cả 4/4 và 3/4).',
        'Khác biệt nằm ở lúc phách 1 quay lại: 4/4 đếm 1 2 3 4, còn 3/4 đếm 1 2 3 (MẠNH–nhẹ–nhẹ).',
        'Vì phách mạnh quay lại sau mỗi 3 phách, nếu cố đếm 4 trên bài nhịp 3/4 thì phách 1 sẽ bị lệch dần.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Bắt đầu bằng quạt xuống ở cả ba phách 3/4, rồi thêm quạt lên ở phách 2 và 3. Cả hai vòng đều dùng các open chord quen thuộc ở giọng G (G, C và D).',
        'Để tiếng đàn nghe rõ MẠNH–nhẹ–nhẹ, quạt đầy tay hơn ở phách 1 (từ dây bass của hợp âm) và lướt nhẹ hơn trên các dây mỏng ở phách 2 và 3.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ở nhịp 3/4 này, mỗi ô hợp âm ứng với trọn một bar. Cả hai bài đều mở đầu bằng pickup (ô lấy đà)—một hoặc hai nốt ở phách 3 trước bar đầu tiên—nên ô đầu (—) không có hợp âm.',
        'Làm ở giọng G với I (G), IV (C) và V (D): bấm Nghe giai điệu trước, điền hợp âm vào từng ô (thử I trước, rồi V, rồi IV), rồi bấm Phát để nghe hợp âm ghép với giai điệu và bấm Kiểm tra khi xong.',
      ],
    },
  },
  blocks: {
    count: {
      intro: 'Bấm 3 phách và 4 phách ở mục Nghe mẫu trước để nghe so sánh trên hợp âm G, rồi bấm Bắt đầu cho tám câu hỏi. Gõ chân theo từng phách, đếm từ mỗi tiếng click cao và cố gắng đúng ít nhất 6/8 câu ngay lần đầu.',
      ask: 'Ba hay bốn phách trong một bar?',
      answers: {
        three: '3 phách',
        four: '4 phách',
      },
      right: 'Đúng: {answer} trong một bar.',
      wrong: 'Đó là {answer} trong một bar. Giờ nghe {other} trong một bar để so sánh, hoặc bấm Nghe lại để nghe lại câu hỏi.',
    },
    beat: {
      intro: 'Tiếng click này ở nhịp 4/4. Bấm Bắt đầu (chỉnh Tempo lên 90 BPM cho khớp bài quạt 3/4 bên dưới), đếm 1 2 3 4 theo tiếng click cao ở phách 1, rồi thử đếm 1 2 3 đè lên—nghe xem tiếng "1" của bạn bị lệch khỏi tiếng click cao ngay ở bar kế tiếp. Xong thì bấm Dừng.',
    },
    waltz: {
      intro: 'Bấm Phát, chờ 3 phách đếm vào (1 2 3) rồi quạt xuống ở mỗi phách trên G–G–C–G (I–I–IV–I). Kéo Tempo chậm lại nếu 90 BPM hơi nhanh, và cố chơi hai vòng liền không bị vội khi chuyển sang C.',
    },
    waltz2: {
      intro: 'Giờ giữ tay quạt đung đưa xuống-lên đều theo các mũi tên: xuống ở 1 (bỏ qua mũi tên lên mờ ở "và"), rồi xuống-lên ở "2 và" và "3 và" (D–D U D U). Bấm Phát, chờ đếm vào và chơi hai vòng đều tay trên G–D–D–G (I–V–V–I).',
    },
    first: {
      intro: 'Happy Birthday ở giọng G (mỗi bar một hợp âm). Sau hai phách lặng ở ô đầu (—), nốt pickup vang lên ở phách 3 rồi rơi vào hợp âm đầu tiên. Điền đủ tám ô hợp âm, bấm Kiểm tra, rồi bấm Phát và quạt đàn theo.',
      ask: 'Chọn hợp âm cho mỗi ô',
      result: 'Đúng {right} trên {total} ô.',
      allRight: 'Đúng hết: mọi hợp âm đều khớp.',
    },
    second: {
      intro: 'Amazing Grace (nửa đầu) ở giọng G. Nghe kỹ hai bar cuối: đây mới là nửa đầu đoạn hát nên bài dừng lơ lửng xa hợp âm I chứ chưa kết về I. Khi mọi ô đã đúng, bấm Phát và quạt đàn theo.',
      ask: 'Chọn hợp âm cho mỗi ô',
      result: 'Đúng {right} trên {total} ô.',
      allRight: 'Đúng hết: mọi hợp âm đều khớp.',
    },
  },
  check: [
    {
      question: 'Nhịp 3/4 có nghĩa là gì?',
      options: ['Ba phách trong một bar.', 'Ba bar trong một bài hát.', 'Chơi ba hợp âm cùng một lúc.'],
      why: 'Trong nhịp 3/4, con số phía trên cho biết có ba phách trong mỗi bar.',
    },
    {
      question: 'Để tìm time signature của bài hát bằng tai, hãy đếm từ…',
      options: ['mỗi phách mạnh.', 'cuối bài hát.', 'nốt giai điệu nhanh nhất.'],
      why: 'Phách 1 của mỗi bar là phách mạnh. Đếm các phách từ phách mạnh này sang phách mạnh tiếp theo sẽ cho biết mỗi bar có bao nhiêu phách.',
    },
    {
      question: 'Trong nhịp 3/4, các hợp âm thường đổi ở…',
      options: ['phách 1.', 'phách 2.', 'phách 3.'],
      why: 'Hợp âm hầu như luôn đổi ở phách mạnh (phách 1) của bar.',
    },
  ],
  canDo: [
    'Tôi có thể nghe ra bài hát đếm nhịp 3 hay nhịp 4 (đúng ít nhất 6/8 câu ngay lần đầu).',
    'Tôi có thể quạt đều nhịp 3/4 (quạt xuống hết và mẫu D–D U D U) qua các lần đổi hợp âm ở giọng G.',
    'Tôi đã tìm được hợp âm cho Happy Birthday và Amazing Grace ở nhịp 3/4 và quạt đàn theo.',
  ],
};
