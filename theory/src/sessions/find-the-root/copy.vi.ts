import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Root: nốt nghe như về nhà',
  summary: 'Nghe khi nào đoạn nhạc đã kết thúc trọn vẹn, ngân nga root của nó và tìm nốt đó trên dây 6.',
  goal: 'Sau buổi học này bạn có thể nghe khi nào đoạn nhạc đã kết thúc trọn vẹn, ngân nga root của nó và tìm nốt đó trên dây to nhất.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm trưởng nghe tươi sáng và hợp âm thứ nghe trầm buồn; E và Em có cùng một root là E.',
    'Âm nhạc có phách đều đặn, và bạn đếm nó 1 2 3 4.',
    'Bạn có thể quạt một hợp âm một lần trên mỗi phách.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Có những đoạn kết nghe trọn vẹn, như dấu chấm ở cuối câu.',
        'Có những đoạn kết khác nghe như một câu hỏi: âm nhạc còn muốn đi tiếp.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Mỗi hợp âm có root riêng (E và Em đều có root là E), và cả bài nhạc cũng có một root chung nơi toàn bộ vòng hợp âm nghỉ lại và nghe như về nhà (trong nhạc lý thường gọi là âm chủ).',
        'Tập hợp các nốt và hợp âm quanh root đó là giọng của bài nhạc. Khi nói "bài này ở giọng G", G là root của giọng.',
        'Một phím là nửa cung; hai phím là một cung. Trên dây 6, E–F (phím 0–1) và B–C (phím 7–8) chỉ cách nhau một phím (nửa cung), không có phím nào ở giữa.',
        'Giữa F (phím 1) và G (phím 3) là phím 2, mang hai tên gọi: F♯ (cao hơn F một phím) hoặc G♭ (thấp hơn G một phím). Các nốt tự nhiên còn lại trên dây 6 là A (phím 5) và D (phím 10).',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Ứng dụng quạt hợp âm G. Hãy ngân nga theo và trượt giọng lên xuống cho đến khi một nốt nghe như được nghỉ ngơi. Nốt đó là G.',
        'Bây giờ hãy tìm nó trên dây 6, phím 3, và gảy nó ở mỗi phách 1.',
        'Bạn chưa cần hình hợp âm G: nó sẽ có ở buổi học 5.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ứng dụng chơi bốn hợp âm ở một giọng nào đó. Hãy ngân nga nốt cho cảm giác kết thúc trọn vẹn nhất.',
        'Bấm thử các phím trên dây 6 bên dưới (hoặc gảy trên đàn của bạn) để tìm đúng nốt đó, rồi mở đáp án.',
      ],
    },
  },
  blocks: {
    finished: {
      intro: 'Nghe bốn hợp âm. Câu nhạc nghe đã trọn vẹn chưa, hay vẫn còn muốn đi tiếp?',
      ask: 'Đã kết thúc, hay chưa?',
      answers: { finished: 'Đã kết thúc', notFinished: 'Chưa kết thúc' },
      right: 'Đúng: {answer}.',
      wrong: 'Đó là {answer}. Một câu nhạc chỉ kết thúc khi hợp âm cuối là hợp âm mà câu nhạc muốn nghỉ lại: {detail}. Hãy nghe lại bốn hợp âm, giờ có thêm {detail} ở cuối.',
    },
    home: {
      intro: 'Bấm vào nốt bất kỳ trên dây 6 để nghe thử, rồi làm bài đố cho đến khi bạn tìm được G, A, C, D và E mà không cần đếm.',
    },
    hum: {
      intro: 'Ngân nga theo hợp âm G cho đến khi một nốt nghe như được nghỉ ngơi. Rồi gảy G ở dây 6, phím 3, trên mỗi phách 1.',
    },
    root: {
      intro: 'Nghe bốn hợp âm, ngân nga nốt root, rồi dò tìm nó trên dây 6.',
      ask: 'Tìm root trên dây 6.',
      answer: 'Root là {detail}: phím {answer} trên dây 6.',
    },
  },
  check: [
    {
      question: 'Root của một bài hát là…',
      options: ['nốt đầu tiên của bài hát.', 'nốt mà bài hát nghỉ lại.', 'nốt cao nhất của bài hát.'],
      why: 'Root là nốt mà bài hát nghỉ lại: nơi giai điệu khép lại trọn vẹn.',
    },
    {
      question: 'Lên một phím trên cùng một dây là…',
      options: ['cao hơn nửa cung.', 'cao hơn hai nửa cung.', 'vẫn là nốt đó.'],
      why: 'Mỗi phím là nửa cung, nên lên một phím là cao hơn nửa cung.',
    },
    {
      question: 'Một bài ở giọng A có root trên dây 6 ở phím…',
      options: ['0', '3', '5'],
      why: 'Trên dây 6, A ở phím 5: E (dây buông), F (1), G (3), A (5).',
    },
  ],
  canDo: [
    'Tôi có thể nghe một câu nhạc đã kết thúc hay chưa.',
    'Tôi có thể ngân nga root của một chuỗi hợp âm.',
    'Tôi có thể tìm nốt đó trên dây 6.',
  ],
};
