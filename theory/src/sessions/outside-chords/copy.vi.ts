import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Hợp âm ngoài giọng',
  summary: 'Nhận biết hợp âm ngoài giọng: nghe ♭VII, iv, III7 và chơi vòng hợp âm của chúng.',
  goal: 'Sau buổi học này bạn có thể nghe ra khi một hợp âm bước ra ngoài giọng, gọi tên ♭VII, iv, III7 ở giọng G và chơi các vòng hợp âm của chúng.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Ở giọng G trưởng, bốn hợp âm quen thuộc trong giọng là G (I), C (IV), D (V) và Em (vi).',
    'V7 hút mạnh về I; số La Mã viết thường chỉ hợp âm thứ.',
    'Hợp âm chặn shape E ở phím 1 là F; shape Am trên dây 5 cho các hợp âm thứ (phím 3 là Cm).',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Phần lớn bài hát chỉ dùng các hợp âm trong cùng một giọng, nhưng một hợp âm bất ngờ có thể làm cả câu bùng lên hoặc trầm hẳn xuống.',
        'Mỗi câu phát bốn bar ở một giọng trưởng, mỗi bar bốn nhát quạt xuống. Bar 1 luôn là I, và đúng một trong các bar 2, 3 hoặc 4 là hợp âm ngoài giọng.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Ba hợp âm ngoài giọng sau gặp nhiều nhất trong các bài giọng trưởng, minh họa ở giọng G:',
        '1. Mượn từ giọng thứ có cùng root (giọng G thứ): ♭VII là hợp âm trưởng thấp hơn I một cung (hai phím — F ở giọng G), tạo chất rock mạnh; iv là hợp âm IV đổi thành thứ (Cm ở giọng G), tạo nét hoài niệm khi đi ngay sau IV.',
        '2. Dẫn tạm về vi (còn viết là V/vi): III7 là hợp âm dominant 7 dựng trên bậc 3 (B7 ở giọng G). Nó hút vào Em (vi) giống V7 hút về I, khi nốt D♯ ở dây 4 phím 1 đi lên một phím tới E ở dây 4 phím 2.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Tập từng hợp âm ngoài giọng trong vòng bốn bar ở giọng G theo kiểu quạt D-D-D-DU. Bấm Phát, chờ một bar đếm vào 1 2 3 4, và giảm Tempo nếu cần thêm thời gian cho hợp âm chặn.',
        'Nhắm chơi sạch hai vòng liên tiếp ở mỗi bài mà không bị hụt phách 1.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bar 1 luôn là I; các bar 2, 3 và 4 có thể dùng hợp âm trong giọng (I, IV, V, vi) hoặc bất kỳ hợp âm nào trong ba hợp âm ngoài giọng (♭VII, iv, III7).',
        'Trước tiên hãy nghe xem bar nào lệch khỏi giọng, rồi thử ♭VII (chất rock), iv (chùng xuống thứ sau IV) hoặc III7 (hút vào vi). Nhắm đúng hai vòng liên tiếp ở giọng G, rồi đổi Giọng sang D.',
      ],
    },
  },
  blocks: {
    odd: {
      intro:
        'Bắt đầu ở giọng G. Bấm Bar 2, Bar 3 và Bar 4 dưới mục Nghe mẫu trước để nghe hợp âm ngoài giọng nằm ở từng bar, rồi bấm Bắt đầu và nhắm đúng ít nhất 6/8 câu ngay lần đầu. Khi quen tai, thử đổi Giọng sang D, A, C hoặc Tất cả.',
      ask: 'Bar nào chứa hợp âm ngoài giọng?',
      answers: {
        '2': 'Bar 2',
        '3': 'Bar 3',
        '4': 'Bar 4',
      },
      right: 'Đúng: {answer}. Hợp âm ngoài giọng là {detail}.',
      wrong:
        'Đó là {answer}: {detail}. Nghe so sánh: trước tiên là bốn bar có {detail}, rồi đổi bar đó về {diatonic} trong giọng.',
    },
    guests: {
      intro:
        'Bấm Quạt trên từng cặp thẻ để nghe sự đối lập: D (V) rồi F (♭VII), C (IV) rồi Cm (iv), và B7 (III7) resolve vào Em (vi). Xem shape trên cần đàn: F là hợp âm chặn shape E ở phím 1, Cm là hợp âm chặn shape Am ở phím 3, còn B7 là open chord (bỏ dây 6).',
    },
    flat7: {
      intro:
        'I–♭VII–IV–I (G–F–C–G). Bấm F bằng hợp âm chặn shape E ở phím 1 rồi về open chord C và G, nghe lực đẩy kiểu rock khi F vào ở bar 2.',
    },
    minor4: {
      intro:
        'I–IV–iv–I (G–C–Cm–G). Chuyển từ open chord C lên hợp âm chặn shape Am ở phím 3 cho Cm (bỏ dây 6), và nghe màu hợp âm dịu từ trưởng sang thứ giữa bar 2 và bar 3.',
    },
    three7: {
      intro:
        'I–III7–vi–IV (G–B7–Em–C). Cả bốn đều là open chord: giữ nguyên ngón giữa ở dây 5 phím 2 khi chuyển từ B7 sang Em (dây 4 đi từ phím 1 lên phím 2), và nghe B7 hút vào bar 3.',
    },
    fill: {
      intro:
        'Bấm Bắt đầu để nghe cả bốn bar (giảm Tempo nếu cần). Chọn số La Mã cho bar 2, 3 và 4—mỗi nút sẽ quạt hợp âm đó để bạn dò bằng tai—rồi bấm Kiểm tra.',
      ask: 'Chọn một số La Mã cho mỗi bar',
      allRight: 'Cả bốn bar đều đúng. Bấm Tiếp theo cho vòng mới, hoặc đổi Giọng sang D.',
      someWrong:
        'Một số bar chưa đúng. Bấm Nghe lại để nghe đáp án vừa hiện ở trên, rồi bấm Tiếp theo cho vòng mới.',
    },
  },
  check: [
    {
      question: 'Ở giọng G trưởng, hợp âm ♭VII là hợp âm nào?',
      options: ['F♯', 'F', 'Em'],
      why: 'Thấp hơn G một cung là F, nên ♭VII ở giọng G trưởng là hợp âm F trưởng.',
    },
    {
      question: 'Hợp âm iv khác với IV ở điểm nào?',
      options: [
        'Là hợp âm thứ thay vì hợp âm trưởng.',
        'Có thêm bậc 7.',
        'Bấm cao hơn một phím.',
      ],
      why: 'iv lấy hợp âm IV trưởng của giọng và chuyển thành hợp âm thứ.',
    },
    {
      question: 'Hợp âm III7 tự nhiên dẫn về hợp âm nào?',
      options: ['I', 'IV', 'vi'],
      why: 'III7 là hợp âm dominant 7 đóng vai V7 dẫn về vi—ở giọng G, B7 hút vào Em khi D♯ lên nửa cung thành E.',
    },
  ],
  canDo: [
    'Nghe ra bar nào chứa hợp âm ngoài giọng.',
    'Chơi sạch nhịp cả ba vòng hợp âm bốn bar ở giọng G.',
    'Gọi tên ♭VII, iv và III7 ở giọng G.',
  ],
};
