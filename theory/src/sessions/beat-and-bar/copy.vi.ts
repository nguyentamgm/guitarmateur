import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Phách và bar',
  summary: 'Đếm 1 2 3 4, quạt trên mỗi phách, và chuyển giữa Em cùng Am đúng phách 1.',
  goal: 'Sau buổi tập này bạn có thể đếm 1 2 3 4, quạt trên mỗi phách, và chuyển giữa Em cùng Am đúng phách 1.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Một hợp âm gồm nhiều nốt vang lên cùng lúc: hợp âm trưởng nghe tươi sáng và hợp âm thứ nghe trầm buồn.',
    'Bạn đã bấm được Em bằng ngón giữa và ngón áp út ở phím 2 dây 5 và dây 4, quạt cả sáu dây.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Âm nhạc có một nhịp đập đều đặn mà bạn có thể gõ chân theo.',
        'Bạn sẽ nghe bốn tiếng click và bốn lần quạt đàn: hãy nghe xem mỗi lần quạt rơi đúng tiếng click hay rơi vào giữa các tiếng click.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Nhịp đập đều đặn đó gọi là phách. Các phách đi theo từng nhóm, thường là bốn: một nhóm như vậy là một bar.',
        'Đếm "1 2 3 4"; phách 1 nhấn mạnh hơn một chút. Tempo là tốc độ đi của các phách, tính bằng BPM (số phách mỗi phút): mỗi tiếng click là một phách, nên 60 BPM là một phách mỗi giây.',
        'Hợp âm hầu như luôn đổi ở phách 1.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Am là hợp âm mới: dời hai ngón bấm Em (ngón giữa và áp út) sang dây mảnh hơn một dây — vào dây 4 phím 2 và dây 3 phím 2 — rồi thêm ngón trỏ ở dây 2 phím 1. Dấu × trên dây 6 nghĩa là bỏ dây 6: quạt xuống từ dây 5 buông qua các dây 5 tới 1.',
        'Quạt xuống một lần trên mỗi phách: hai bar Em (cả sáu dây), rồi hai bar Am (từ dây 5). Ngay sau khi quạt phách 4, chuyển ngón tay để hợp âm tiếp theo chạm dây đúng phách 1.',
        'Nếu chuyển bị trễ, hạ Tempo xuống (kể cả 50 BPM) cho tới khi bạn chơi sạch hai vòng liên tiếp rồi mới tăng dần.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bây giờ đổi hợp âm sau mỗi bar: Em, Am, Em, Am. Mục tiêu là chơi liền hai vòng trọn vẹn (tám bar) ở 80 BPM mà mọi lần đổi đều rơi đúng phách 1.',
        'Nếu 80 BPM còn gấp, hạ Tempo xuống 60–70 BPM trước; đều nhịp quan trọng hơn nhanh.',
      ],
    },
  },
  blocks: {
    onBeat: {
      intro: 'Bấm Đúng tiếng click và Ở giữa các tiếng click ở mục Nghe mẫu trước để so sánh, rồi bấm Bắt đầu cho tám câu hỏi. Nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu. Nếu chọn sai, bấm Nghe so sánh để nghe lại cả hai.',
      ask: 'Tiếng đàn rơi đúng tiếng click hay ở giữa các tiếng click?',
      answers: { on: 'Đúng tiếng click', off: 'Ở giữa các tiếng click' },
      right: 'Đúng: {answer}.',
      wrong: 'Đó là {answer}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    beat: {
      intro: 'Bấm Bắt đầu, gõ chân theo từng tiếng click và đọc "1" ở tiếng click cao hơn. Hạ Tempo nếu muốn chậm hơn.',
    },
    counting: {
      intro: 'Bấm Bắt đầu và đếm to 1 2 3 4 theo con trỏ (giữ mục Đếm ở Phách). Đổi Âm thanh sang Chỉ click để tự đếm chỉ với tiếng click.',
    },
    shapes: {
      intro: 'Bấm Quạt trên thẻ Em và Am để nghe từng hợp âm, rồi gảy từng dây từ 6 tới 1 trên Em và từ 5 tới 1 trên Am sao cho mọi dây vang rõ (tạm bỏ qua các ký hiệu nhỏ cạnh tên hợp âm và trong chấm ở buổi này).',
    },
    slow: {
      intro: 'Bấm Phát, đếm theo một bar đếm vào 1 2 3 4 rồi quạt xuống trên mỗi phách ở 60 BPM: hai bar Em, rồi hai bar Am. Nhắm chơi sạch hai vòng liên tiếp.',
    },
    changes: {
      intro: 'Bấm Phát, đếm theo bar đếm vào 1 2 3 4, rồi quạt xuống trên mỗi phách và đổi giữa Em và Am ở phách 1 của từng bar.',
    },
  },
  check: [
    {
      question: 'Có bao nhiêu phách trong mỗi bar của buổi học này?',
      options: ['3', '4', '6'],
      why: 'Các bar trong buổi học này có 4 phách: đếm 1 2 3 4.',
    },
    {
      question: 'Hợp âm hầu như luôn thay đổi khi nào?',
      options: ['Ở phách 1.', 'Ở phách 4.', 'Ở giữa các phách.'],
      why: 'Hợp âm hầu như luôn thay đổi ở phách 1, phách đầu tiên của một bar mới.',
    },
    {
      question: 'Bạn nên làm gì nếu chuyển hợp âm bị trễ?',
      options: ['Bỏ qua hợp âm đó và chờ.', 'Quạt nhanh hơn ở phách tiếp theo.', 'Giảm tempo xuống và giữ đều phách.'],
      why: 'Giảm tempo giúp các ngón tay có đủ thời gian tiếp dây sạch sẽ ở phách 1 trong khi vẫn giữ phách đều.',
    },
  ],
  canDo: [
    'Tôi có thể đếm 1 2 3 4 theo tiếng click.',
    'Tôi có thể quạt Em và Am rõ tiếng trên mỗi phách (bỏ dây 6 khi bấm Am).',
    'Tôi có thể đổi giữa Em và Am đúng phách 1 qua hai vòng liên tiếp mà không bị khựng.',
  ],
};
