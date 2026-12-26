import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Root: nốt nghe như về nhà',
  summary: 'Nghe câu nhạc kết thúc trọn vẹn, bắt đúng nốt root và tìm nó trên dây 6.',
  goal: 'Sau buổi này bạn có thể nghe câu nhạc đã kết thúc hay chưa và tìm nốt root trên dây 6.',
  needs: 'Đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm trưởng nghe sáng, hợp âm thứ nghe buồn.',
    'Đếm đều 1 2 3 4 và quạt mỗi phách một lần.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: ['Có câu nhạc kết thúc trọn vẹn như dấu chấm. Có câu còn lửng lơ như câu hỏi.'],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Nốt mà bài nhạc dừng lại và nghe như về nhà là root (mỗi hợp âm cũng có root riêng, như E và Em đều có root là E). Bài ở giọng G nghĩa là G là root.',
        'Một phím = nửa cung; hai phím = một cung. Các nốt tự nhiên trên dây 6: E (0), F (1), G (3), A (5), B (7), C (8), D (10). Chỉ có E–F và B–C nằm sát nhau một phím.',
        'Phím ở giữa mang hai tên: ♯ (lên 1 phím) hoặc ♭ (xuống 1 phím), ví dụ phím 2 là F♯ hoặc G♭. Buổi này chỉ cần các nốt tự nhiên.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Bấm Phát để nghe hợp âm G. Gảy nốt G (dây 6, phím 3) ở mỗi phách 1 và ngân nhẹ theo đúng nốt đó.',
        'Sau đó đổi sang A (phím 5) và E (dây buông). Chưa cần bấm hợp âm: phần đó học ở buổi 5.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ứng dụng chơi bốn hợp âm và giữ hợp âm cuối. Tập trung vào hợp âm cuối đó, dò nốt root trên dây 6 (trên màn hình hoặc trên đàn của bạn), rồi mở đáp án.',
      ],
    },
  },
  blocks: {
    finished: {
      intro: 'Nghe bốn hợp âm. Đoạn kết nghe đã trọn vẹn chưa?',
      ask: 'Đã kết thúc, hay chưa?',
      answers: { finished: 'Đã kết thúc', notFinished: 'Chưa kết thúc' },
      right: 'Đúng: {answer}.',
      wrong: 'Đáp án: {answer}. Câu nhạc chỉ kết trọn vẹn ở {detail}. Nghe lại khi kết bằng {detail}.',
    },
    home: {
      intro: 'Bật "Hiện" ở mục Tên nốt để xem và nghe dây 6, rồi chuyển sang "Ẩn" để làm bài đố.',
    },
    hum: {
      intro: 'G: phím 3 · A: phím 5 · E: dây 6 buông.',
    },
    root: {
      intro: 'Bấm Bắt đầu, nghe kỹ hợp âm cuối và tìm root trên dây 6.',
      ask: 'Tìm root trên dây 6.',
      answer: 'Root là {detail}: phím {answer} trên dây 6.',
      replayAnswer: 'Nghe nốt root',
    },
  },
  check: [
    {
      question: 'Root của một bài hát là…',
      options: ['nốt đầu tiên của bài.', 'nốt mà bài nghỉ lại.', 'nốt cao nhất của bài.'],
      why: 'Root là nốt mà bài nhạc nghỉ lại và kết thúc trọn vẹn.',
    },
    {
      question: 'Lên một phím trên cùng một dây là…',
      options: ['cao hơn nửa cung.', 'cao hơn một cung.', 'vẫn là nốt đó.'],
      why: 'Mỗi phím tương ứng nửa cung.',
    },
    {
      question: 'Bài ở giọng A có root trên dây 6 ở phím…',
      options: ['0', '3', '5'],
      why: 'Trên dây 6: E (0), F (1), G (3), A (5).',
    },
  ],
  canDo: [
    'Tôi nghe được câu nhạc đã kết thúc hay chưa.',
    'Tôi nhận ra được nốt root bằng tai.',
    'Tôi tìm được nốt đó trên dây 6.',
  ],
};
