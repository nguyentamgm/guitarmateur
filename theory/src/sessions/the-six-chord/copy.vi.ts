import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Hợp âm trầm trong giọng trưởng: vi',
  summary: 'Làm quen với hợp âm vi — một hợp âm thứ thường gặp trong vòng pop — và lắng nghe cách nó làm dịu vòng hợp âm.',
  goal: 'Sau buổi học này bạn có thể nhận ra hợp âm vi bằng tai, chơi I–V–vi–IV và I–vi–IV–V ở giọng G, và biết hợp âm vi nằm ở đâu trong giọng.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'I, IV và V là ba hợp âm trưởng của một giọng trưởng (G, C và D trong giọng G).',
    'Hợp âm trưởng nghe sáng và mở; hợp âm thứ nghe trầm và lắng đọng hơn.',
    'Hợp âm đổi ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một bài hát ở giọng trưởng không nhất thiết lúc nào cũng sáng. Nhiều bài đan cài một hợp âm thứ để thêm nét trầm và lắng đọng.',
        'Bên dưới là bốn bar ở giọng G, mỗi bar bốn nhịp quạt xuống. Bar 1 luôn là G (I), và đúng một trong các bar 2, 3 hoặc 4 là hợp âm thứ.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Dựng một triad trên bậc 6 của G major scale (nốt E), bạn được hợp âm E thứ: Em. Vì là hợp âm thứ, nó được viết bằng số La Mã chữ thường: vi.',
        'Em (E–G–B) có chung hai nốt với G (G–B–D). Vì vậy vi nghe gần như về nhà—vững giống hợp âm I, nhưng trầm hơn.',
        'Cùng với I, IV và V, vi là một trong những hợp âm thường gặp nhất trong nhạc pop (một giọng trưởng còn có hợp âm thứ ở ii và iii—tức Am và Bm trong giọng G).',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Ở giọng G, cả bốn hợp âm—G (I), D (V), Em (vi) và C (IV)—đều là open chord bạn đã biết. Kiểm tra từng shape trước, rồi chơi hai vòng bốn bar quen thuộc theo kiểu D-D-D-DU.',
        'Cả hai vòng lặp đều giữ ở giọng G để bạn chơi trọn bằng open chord. Các giọng khác cần hợp âm chặn cho bậc vi (chẳng hạn Bm ở giọng D, dạy ở buổi 14); nếu muốn chơi ở giọng khác ngay hôm nay, hãy kẹp capo ở phím 2 và giữ nguyên các shape của giọng G để vang ra giọng A.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bar 1 luôn là I, còn bar 2, 3 và 4 dùng I, IV, V hoặc vi. Hãy bắt bar nghe trầm trước—đó là vi—rồi nghe xem các bar sáng hơn đang nghỉ ở nhà (I), đi xa êm dịu (IV) hay kéo về (V).',
        'Bắt đầu ở giọng G và đặt mục tiêu đúng ba vòng liên tiếp. Sau đó đổi Giọng sang D để nghe cùng các số bậc ở cao độ cao hơn—trong giọng D, vi là Bm, và vì đây là bài luyện tai nên bạn chỉ cần nghe.',
      ],
    },
  },
  blocks: {
    minor: {
      intro: 'Bấm Nghe mẫu trước để nghe hợp âm thứ (Em) nằm ở bar 2, 3 hoặc 4, rồi bấm Bắt đầu cho tám câu hỏi. Đếm 1 2 3 4 theo mỗi bar và đặt mục tiêu đúng ít nhất 6 / 8 câu.',
      ask: 'Bar nào có hợp âm thứ?',
      answers: {
        '2': 'Bar 2',
        '3': 'Bar 3',
        '4': 'Bar 4',
      },
      right: 'Đúng: {answer}. Hợp âm thứ là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Nghe lại bốn bar—hợp âm thứ được quạt một lần ngân trọn bar.',
    },
    family: {
      intro: 'Bấm I (G) rồi bấm vi (Em) bên dưới để so tiếng hai hợp âm và thấy nốt G cùng nốt B sáng lên ở cả hai. Tạm bỏ qua ii, iii và vii°.',
    },
    shapes: {
      intro: 'Bấm Quạt trên từng thẻ để kiểm tra G (I), D (V), Em (vi) và C (IV). Tập chuyển mượt giữa D, Em và C trước khi bật vòng lặp.',
    },
    loopA: {
      intro: 'Bấm Phát, chờ một bar đếm vào 1 2 3 4 rồi quạt I–V–vi–IV (G–D–Em–C) theo kiểu D-D-D-DU (giảm Tempo nếu 80 BPM hơi nhanh). Nhắm chơi sạch hai vòng liên tiếp và nghe Em làm dịu đoạn nối giữa D và C.',
    },
    loopB: {
      intro: 'Bây giờ thử I–vi–IV–V (G–Em–C–D), nơi Em đi ngay sau G. Bấm Phát, chờ bar đếm vào và nhắm chơi sạch hai vòng liên tiếp.',
    },
    fill: {
      intro: 'Bấm Bắt đầu để nghe bốn bar (giảm Tempo nếu cần). Chọn số La Mã cho bar 2, 3 và 4—mỗi nút sẽ quạt hợp âm đó để bạn dò bằng tai—rồi bấm Kiểm tra.',
      ask: 'Chọn hợp âm cho mỗi bar',
      allRight: 'Cả bốn bar đều đúng.',
      someWrong: 'Một số bar chưa đúng. Bấm Nghe lại để so sánh, rồi bấm Tiếp theo cho vòng mới.',
    },
  },
  check: [
    {
      question: 'Trong giọng trưởng, vì sao hợp âm bậc 6 được viết bằng chữ thường là vi?',
      options: ['Vì nó là một hợp âm thứ.', 'Vì nó có sáu nốt.', 'Vì nó được quạt nhỏ hơn.'],
      why: 'Quy ước số La Mã dùng chữ thường (như vi) cho hợp âm thứ và chữ hoa (như I, IV, V) cho hợp âm trưởng.',
    },
    {
      question: 'Trong giọng G, hợp âm vi là…',
      options: ['Em', 'Am', 'Bm'],
      why: 'Đếm sáu bậc của G major scale (G, A, B, C, D, E) cho ra E: hợp âm vi là Em.',
    },
    {
      question: 'Vòng bốn hợp âm I–V–vi–IV nổi tiếng vì hợp âm vi…',
      options: ['thêm nét lắng đọng vào giọng trưởng.', 'đổi hẳn bài hát sang giọng thứ.', 'luôn phải bấm bằng hợp âm chặn.'],
      why: 'Hợp âm vi mang lại sự tương phản cảm xúc sâu lắng trước khi IV và V nâng âm nhạc quay về nhà.',
    },
  ],
  canDo: [
    'Tôi có thể nhận ra hợp âm vi bằng tai giữa I, IV và V.',
    'Tôi có thể chơi sạch I–V–vi–IV và I–vi–IV–V ở giọng G.',
    'Tôi biết trong giọng G, hợp âm vi là Em.',
  ],
};
