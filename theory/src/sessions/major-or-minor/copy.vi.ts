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
        'Một nốt là một cao độ mang tên chữ cái từ A đến G. Trên guitar, sáu dây được đánh số từ mảnh nhất (1) đến dày nhất (6); khi lên dây chuẩn, từ dây 6 tới dây 1 các dây buông là E–A–D–G–B–E.',
        'Trên mọi sơ đồ ở đây, dây 1 nằm ở hàng trên cùng và dây 6 ở dưới cùng. Số phím đếm các ngăn dọc cần đàn tính từ nut (0 là dây buông), còn dấu × nghĩa là không gảy dây đó.',
        'Hợp âm tươi sáng gọi là trưởng (viết mỗi chữ cái, như E); hợp âm trầm buồn gọi là thứ (thêm chữ m thường, như Em). Trưởng và thứ cùng tên chữ cái chỉ khác nhau đúng một phím trên một dây.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Để bấm Em, đặt hai ngón vào dây 5 phím 2 và dây 4 phím 2, ngay sát sau thanh phím. Cả Em và E đều không có dấu ×, nên hãy quạt xuống qua cả sáu dây.',
        'Giữ nguyên hai ngón đó rồi thêm một ngón ở dây 3 phím 1 để thành E. Gảy riêng dây 3 khi chuyển Em → E để nghe G buông lên một phím thành G♯.',
        'Tự kiểm tra: gảy lần lượt từng dây từ dây 6 tới dây 1 trên Em và E sao cho mọi dây vang rõ, rồi chuyển Em → E → Em bốn lần liền mạch không bị khựng.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ứng dụng sẽ phát một hợp âm dây buông trưởng hoặc thứ (E, Em, A, Am, D hoặc Dm). Hãy nghe xem nó là trưởng hay thứ, rồi quạt E (nếu nghe trưởng) hoặc Em (nếu nghe thứ) trên đàn để so cảm giác — khi đúng là E hoặc Em, tiếng đàn của bạn sẽ khớp hẳn.',
        'Bấm Mở đáp án để xem tên hợp âm (có chữ m là thứ) và shape bấm, rồi bấm Tiếp theo. Nhắm đoán đúng trưởng hay thứ ít nhất 8 trên 10 lần.',
      ],
    },
  },
  blocks: {
    quality: {
      intro: 'Bấm Vui và Buồn ở mục Nghe mẫu trước để so sánh, rồi bấm Bắt đầu cho tám câu hỏi. Nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu. Nếu chọn sai, bấm Nghe so sánh để nghe lại cả hai, hoặc chỉnh Tốc độ quạt ở trên về Chậm.',
      ask: 'Vui hay buồn?',
      answers: { major: 'Vui', minor: 'Buồn' },
      right: 'Đúng. Đó là {answer} ({detail}).',
      wrong: 'Đó là {answer} ({detail}). Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    strings: {
      intro: 'Bấm Gảy dây 6 → 1 (hoặc bấm vào từng chấm ở nut) để nghe các dây buông. Gảy từ dây 6 tới dây 1 trên đàn và chỉnh đúng E–A–D–G–B–E bằng tuner ngoài.',
    },
    open: {
      intro: 'Chọn Em, đổi Nhãn sang Tên nốt, rồi bấm Đổi sang E và ngược lại: chỉ dây 3 thay đổi, dời một phím từ G buông lên G♯. Bấm Quạt để nghe rõ sự khác nhau.',
    },
    shapes: {
      intro: 'Bấm Quạt trên thẻ Em rồi chơi khớp theo trên đàn, sau đó làm tương tự với E. Nhìn vị trí các chấm để biết bấm dây nào, phím nào (tạm bỏ qua các số nhỏ trong chấm ở buổi này).',
    },
    echo: {
      intro: 'Bấm Bắt đầu, dùng Nghe lại nếu cần nghe thêm, quạt E hoặc Em trên đàn rồi bấm Mở đáp án.',
      ask: 'Trưởng hay thứ? Quạt E hoặc Em trên đàn rồi mở đáp án.',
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
      why: 'E và E thứ đều dùng cả sáu dây; chỉ dây 3 hạ xuống một phím (từ G♯ ở phím 1 về G buông).',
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
