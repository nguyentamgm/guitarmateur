import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Các bài hát ở giọng thứ',
  summary: 'Nghe phân biệt giọng trưởng và giọng thứ, thấy cách mỗi giọng trưởng dùng chung hợp âm với relative minor, và chơi vòng hợp âm ở giọng thứ.',
  goal: 'Sau buổi học này bạn có thể phân biệt giọng trưởng và giọng thứ bằng tai, chơi vòng hợp âm ở giọng A thứ và E thứ, và giải thích cách giọng trưởng dùng chung hợp âm với relative minor.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm thứ nghe trầm và lắng đọng hơn hợp âm trưởng.',
    'Trong giọng G trưởng, bậc 6 là Em (vi); trong giọng C trưởng, bậc 6 là Am (vi).',
    'Hợp âm đổi ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một bài hát có thể nghe tươi sáng, mở rộng (giọng trưởng) hoặc trầm và lắng hơn (giọng thứ), tùy hợp âm về nghỉ là trưởng hay thứ.',
        'Bên dưới, ứng dụng phát bốn hợp âm bắt đầu và kết thúc trên hợp âm về nghỉ đó (trên root A, E hoặc D). Nghe kỹ hợp âm đầu và cuối để nhận ra giọng.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Giọng C trưởng và giọng A thứ dùng đúng cùng bảy nốt: A, B, C, D, E, F và G. Vì dùng chung toàn bộ nốt và hợp âm, giọng A thứ là relative minor (giọng song song) của giọng C trưởng (và giọng E thứ là relative minor của giọng G trưởng).',
        'Hợp âm nào đứng vai trò điểm nghỉ sẽ quyết định màu sắc và số La Mã. Khi C là điểm nghỉ (I), nhạc nghe tươi sáng; khi A là điểm nghỉ (i), Am thành i, Dm là iv, F là VI và G là VII.',
        'Trong bộ hợp âm dùng chung đó, hợp âm bậc 5 của giọng A thứ là hợp âm thứ (v = Em), kéo về khá nhẹ. Để kéo mạnh về Am (i), nhiều bài nâng nốt bậc 7 lên nửa cung—G lên G♯—biến Em (v) thành E trưởng (V).',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Trước tiên, nghe lý do hợp âm V trưởng kéo mạnh về nhà: trên dây 3, gảy dây buông G → phím 2 A, rồi phím 1 G♯ → phím 2 A. Sau đó quạt Em → Am rồi E → Am để nghe nốt G♯ trên dây 3 kéo nửa cung vào A.',
        'Vòng 1 ở giọng A thứ dùng các open chord Am (i), Dm (iv) và E (V). Vòng 2 chơi i–VI–VII–i ở giọng E thứ (Em–C–D–Em), dùng toàn open chord bạn đã biết—ở giọng A thứ, VI là F, là hợp âm chặn học ở buổi 14.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Trước hết nghe phân biệt bar thứ và bar trưởng: i (điểm nghỉ) và iv là hợp âm thứ; V, VI và VII là hợp âm trưởng. Trong các bar trưởng, V kéo gắt về i, còn VI và VII nghe ấm hơn và bước dần lên i.',
        'Bắt đầu ở giọng A thứ và đặt mục tiêu đúng ba vòng liên tiếp, rồi đổi Giọng sang E để thử cùng các số bậc ở giọng E thứ. Đây là bài luyện tai nên bạn chỉ cần nghe.',
      ],
    },
  },
  blocks: {
    mode: {
      intro: 'Bấm Trưởng và Thứ ở mục Nghe mẫu trước để so hai giọng trên cùng root A, rồi bấm Bắt đầu cho tám câu hỏi. Đặt mục tiêu đúng ít nhất 6 / 8 câu ngay lần đầu.',
      ask: 'Vòng hợp âm này ở giọng trưởng hay giọng thứ?',
      answers: {
        major: 'Trưởng',
        minor: 'Thứ',
      },
      right: 'Đúng: {answer}. Hợp âm về nghỉ là {detail}.',
      wrong: 'Đó là {answer} ({detail}). Nghe so sánh: trước là {other} trên cùng root, sau là {answer}.',
    },
    relative: {
      intro: 'Bấm Phát vòng khi đang chọn C trưởng, rồi chuyển sang A thứ và bấm Phát vòng lại. Quan sát hàng số La Mã dịch chuyển trên cùng bảy hợp âm—sau đó đổi Giọng sang G để xem G trưởng và E thứ.',
    },
    shapes: {
      intro: 'Bấm Quạt trên từng thẻ để kiểm tra Am (i), Dm (iv) và E (V)—chú ý dấu × ở dây 6 của Am và dây 6, 5 của Dm. Tập chuyển sạch Am → Dm → E → Am trước khi bật vòng.',
    },
    loopA: {
      intro: 'Bấm Phát, chờ một bar đếm vào 1 2 3 4 rồi quạt i–iv–V–i (Am–Dm–E–Am) theo kiểu D-D-D-DU (giảm Tempo nếu 80 BPM hơi nhanh). Nhắm chơi sạch hai vòng liên tiếp và nghe E kéo về Am.',
    },
    loopB: {
      intro: 'Bấm Phát, chờ bar đếm vào rồi quạt i–VI–VII–i ở giọng E thứ (Em–C–D–Em) theo kiểu D-D-D-DU. Nhắm chơi sạch hai vòng liên tiếp và nghe C, D bước lên về Em.',
    },
    fill: {
      intro: 'Bar 1 luôn là i. Bấm Bắt đầu để nghe bốn bar (giảm Tempo nếu cần), chọn số La Mã cho bar 2, 3 và 4—mỗi nút sẽ quạt hợp âm đó để bạn dò bằng tai—rồi bấm Kiểm tra.',
      ask: 'Chọn hợp âm cho mỗi bar',
      allRight: 'Cả bốn bar đều đúng.',
      someWrong: 'Một số bar chưa đúng. Bấm Nghe lại để so sánh, rồi bấm Tiếp theo cho vòng mới.',
    },
  },
  check: [
    {
      question: 'Giọng C trưởng và giọng A thứ là hai giọng relative (song song) vì chúng…',
      options: ['dùng chung đúng bảy nốt.', 'có cùng một nốt root.', 'đều là giọng trưởng.'],
      why: 'Giọng A thứ dùng cùng bảy nốt với giọng C trưởng, nhưng lấy A làm điểm nghỉ (i) thay vì C (I).',
    },
    {
      question: 'Trong giọng thứ, vì sao hợp âm bậc 5 thường được chơi là hợp âm trưởng (V) thay vì hợp âm thứ (v)?',
      options: ['Để kéo mạnh hơn về hợp âm i.', 'Giọng thứ không được dùng hợp âm thứ ở các bậc khác.', 'Vì open chord thứ quá khó bấm.'],
      why: 'Nâng bậc 7 lên nửa cung đưa bậc 3 của hợp âm V nằm ngay dưới root nửa cung, tạo lực kéo mạnh về hợp âm i.',
    },
    {
      question: 'Trong giọng A thứ, ba hợp âm i, iv và V lần lượt là…',
      options: ['Am, Dm, E', 'Am, C, D', 'A, D, E'],
      why: 'Bậc 1 là Am (i), bậc 4 là Dm (iv), và bậc 5 khi nâng nốt bậc 7 (G lên G♯) là E trưởng (V).',
    },
  ],
  canDo: [
    'Tôi có thể phân biệt một vòng hợp âm ở giọng trưởng hay giọng thứ bằng tai.',
    'Tôi có thể chơi sạch i–iv–V–i ở giọng A thứ và i–VI–VII–i ở giọng E thứ.',
    'Tôi có thể giải thích cách một giọng trưởng và relative minor dùng chung cùng bộ hợp âm.',
  ],
};
