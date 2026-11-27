import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Vui hay buồn: trưởng và thứ',
  summary: 'Nghe hợp âm là trưởng hay thứ, và chơi E thứ cùng E trưởng.',
  goal: 'Sau buổi tập này bạn có thể nghe ra một hợp âm là trưởng hay thứ, và chơi E thứ cùng E trưởng.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn (E–A–D–G–B–E) bằng tuner ngoài. Ứng dụng không dùng micro và không tự chấm tiếng đàn của bạn. Khoảng 15 phút.',
  recap: [],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một hợp âm gồm nhiều nốt vang lên cùng lúc.',
        'Một số hợp âm nghe tươi sáng hoặc vui, một số nghe trầm hoặc buồn.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Một nốt là một cao độ có tên chữ cái từ A đến G. Ở lên dây chuẩn, sáu dây buông từ dây dày nhất (dây 6) đến dây mỏng nhất (dây 1) là E–A–D–G–B–E (hai dây E khác cao độ).',
        'Cầm đàn lên và gảy từng dây buông từ dây 6 tới dây 1 để so với tuner ngoài. Trên sơ đồ, dây 1 (mỏng nhất) nằm ở hàng trên cùng và dây 6 (dày nhất) ở dưới cùng; số phím đếm các ô dọc cần đàn, với 0 ở nut là dây buông.',
        'Các hợp âm tươi sáng được gọi là trưởng, các hợp âm trầm buồn là thứ (viết thêm chữ m thường, như Em).',
        'Trên sơ đồ hợp âm, chấm ở nut là dây buông và dấu × nghĩa là không gảy dây đó. Hãy chuyển qua lại giữa E và Em: chỉ dây 3 thay đổi, dời một phím từ G buông lên G♯.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Nhìn hình hợp âm và bấm ngón ngay sát phía sau thanh phím. Cả Em và E đều không có dấu ×, nên hãy quạt xuống qua cả sáu dây.',
        'Bấm Em trước bằng hai ngón, rồi thêm một ngón ở dây 3, phím 1 để thành E.',
        'Gảy riêng dây 3 hoặc hát theo khi chuyển Em → E để nghe nốt G lên một phím thành G♯.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ứng dụng sẽ chơi E hoặc Em. Hãy chơi lại trên đàn những gì bạn vừa nghe, rồi mở đáp án.',
        'Mục tiêu là đúng 10 lần liên tiếp.',
      ],
    },
  },
  blocks: {
    quality: {
      intro: 'Lắng nghe hợp âm và chú ý cảm giác của nó.',
      ask: 'Vui hay buồn?',
      answers: { major: 'Vui', minor: 'Buồn' },
      right: 'Đúng. Đó là {detail}: một hợp âm {answer}.',
      wrong: 'Đó là {detail}: một hợp âm {answer}. Cả hai sẽ phát lại.',
    },
    strings: {
      intro: 'Gảy từng dây buông trên đàn từ dây 6 (dây dày nhất) tới dây 1 (dây mỏng nhất) và so E–A–D–G–B–E với tuner ngoài. Trên hình, dây 1 nằm ở hàng trên cùng.',
    },
    open: {
      intro: 'Chọn E, rồi Em (chữ m chỉ hợp âm thứ). Chấm ở nut là dây buông; dấu × là bỏ không gảy dây đó. Đổi Nhãn sang Tên nốt để thấy nốt G trên dây 3 đổi thành G♯.',
    },
    shapes: {
      intro: 'Đặt ngón tay ngay sau thanh phím (cả sáu dây đều vang, không có dấu ×) và quạt xuống qua cả sáu dây. Gảy riêng dây 3 khi chuyển Em sang E để nghe G lên một phím thành G♯.',
    },
    echo: {
      intro: 'Lắng nghe kỹ, chơi lại hợp âm trên đàn guitar của bạn, rồi mở đáp án.',
      ask: 'Chơi lại những gì bạn vừa nghe.',
      answer: 'Đó là {detail}.',
    },
  },
  check: [
    {
      question: 'Điểm khác nhau giữa E và E thứ là gì?',
      options: [
        'Được chơi trên các dây khác nhau.',
        'Một nốt thấp hơn một phím.',
        'Có thêm hai nốt nữa.',
      ],
      why: 'E và E thứ có cùng root; chỉ một nốt dịch chuyển một phím.',
    },
    {
      question: 'Dây nào là dây 6?',
      options: [
        'Dây dày nhất.',
        'Dây mỏng nhất.',
        'Dây ở giữa.',
      ],
      why: 'Dây 6 là dây dày nhất trên đàn guitar.',
    },
    {
      question: 'Một hợp âm nghe trầm và buồn. Đó thường là…',
      options: [
        'Một hợp âm trưởng.',
        'Một dây buông.',
        'Một hợp âm thứ.',
      ],
      why: 'Hợp âm thứ thường mang cảm giác trầm buồn hơn so với hợp âm trưởng tươi sáng.',
    },
  ],
  canDo: [
    'Tôi có thể nghe ra một hợp âm là trưởng hay thứ.',
    'Tôi có thể chơi Em và E rồi chuyển qua lại giữa hai hợp âm.',
  ],
};
