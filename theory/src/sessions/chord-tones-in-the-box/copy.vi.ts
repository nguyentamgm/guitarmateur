import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Nốt của hợp âm trong box',
  summary: 'Giữ nguyên một box và tìm những nốt thuộc hợp âm đang vang.',
  goal: 'Đáp vào một nốt của hợp âm mới ngay phách 1 và nghe nốt đó hòa với hợp âm.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Bạn có thể dùng cùng một box pentatonic suốt vòng hợp âm trong một giọng.',
    'Bậc của một nốt trong hợp âm được tính từ root của hợp âm đang vang.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Mỗi lượt quạt một hợp âm, chơi hai nốt ngắn rồi ngân nốt thứ ba. Ngân nga nốt dài cuối câu trên nền hợp âm: nốt của hợp âm nghe ổn định, còn nốt ngoài hợp âm nghe lơ lửng và muốn đi tiếp.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Scale cho bạn nhóm nốt hợp với giọng. Hợp âm đang vang cho bạn biết nốt nào trong nhóm đó tạo chỗ đáp chắc nhất.',
        'Triad gồm root (1), bậc 3 và bậc 5; hợp âm 7 thêm bậc 7. Nốt của scale nằm ngoài hợp âm tạo độ căng ngắn và hay nhất khi dẫn vào một nốt của hợp âm.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Giữ tay trong box 1 của A minor pentatonic (phím 5–8). Bắt đầu với hai bar đầu trước: đúng phách 1 của Am, gảy E ở phím 5 dây 2 (bậc 5 của Am); đúng phách 1 của G, gảy G ở phím 8 dây 2 (root của G). Để nốt ngân hoặc nghỉ qua bar 3 và 4 rồi lặp lại.',
        'Khi đã đều tay hai vòng, thêm bar 3 (F): gảy A ở phím 5 dây 1 (bậc 3 của F) hoặc C ở phím 5 dây 3 (bậc 5 của F) vào phách 1, rồi quay lại G ở phím 8 dây 2 ở bar 4. Đặt mục tiêu bốn vòng sạch tiếng liên tiếp.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Chuyển sang G major pentatonic ở thế dây buông (phím 0–3) trên vòng G–D–Em–C. Đúng phách 1 mỗi bar, gảy một nốt của hợp âm: dây 2 buông trên G (B, bậc 3), phím 3 dây 2 trên D (D, root), dây 1 buông trên Em (E, root), và phím 3 dây 1 trên C (G, bậc 5).',
        'Chơi gọn bốn bar đó hai vòng liên tiếp. Sang vòng kế, đổi ít nhất hai nốt đáp sang một chấm sáng khác của hợp âm—ví dụ phím 2 dây 3 trên D (A, bậc 5) hoặc dây 1 buông trên C (E, bậc 3)—và nghe cùng một nốt đổi màu âm ra sao khi hợp âm đổi.',
      ],
    },
  },
  blocks: {
    landing: {
      intro:
        'Bấm Nốt của hợp âm và Nốt ngoài hợp âm ở mục Nghe mẫu trước để so hai nốt kết trên hợp âm Am trước khi bấm Bắt đầu. Chỉ xét nốt ngân ở cuối câu; đặt mục tiêu đúng ít nhất 6/8 câu ở lần thử đầu.',
      ask: 'Nốt cuối có thuộc hợp âm đang vang không?',
      answers: { chordTone: 'Nốt của hợp âm', outside: 'Nốt ngoài hợp âm' },
      right: 'Đúng. Nốt đáp là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    intervals: {
      intro:
        'Nốt của hợp âm được gọi tên theo quãng tính từ root của hợp âm. Root C nằm ở phím 3 dây 5. Bấm phím 7 dây 5 (E) rồi bấm Nghe lần lượt, rồi cùng lúc để nghe quãng 3 trưởng. Bấm Hạ nửa cung rồi bấm Nghe lần lượt, rồi cùng lúc lần nữa để nghe quãng 3 thứ.',
    },
    scale: {
      intro:
        'Chọn Rock i–VII–VI–VII rồi bấm Phát backing. Nhìn box 1 của A minor pentatonic (phím 5–8) và nghe các root của hợp âm đổi bên dưới. Đổi Scale sang Scale sai một lần để nghe vì sao chọn đúng box lại quan trọng.',
    },
    tones: {
      intro:
        'Chọn Rock i–VII–VI–VII ở đây luôn. Khi đang dừng, lần lượt bấm Am, G và F ở mục Hợp âm và xem những chấm nào sáng lên ngay trong phím 5–8, ghi theo bậc của từng hợp âm. Bấm Phát backing để theo dõi các nốt sáng đổi theo từng bar.',
    },
    rock: {
      intro:
        'Giữ Giọng ở A (đầy đủ hợp âm Am–G–F–G) rồi bấm Phát. Các chấm nổi màu đánh dấu nốt của hợp âm đang vang, đánh số từ root của hợp âm đó. Hạ Tempo xuống 70 BPM nếu đổi hợp âm còn nhanh; khi quen giọng A, thử sang E hoặc D.',
    },
    pop: {
      intro:
        'Giữ Giọng ở G, hạ Tempo nếu cần rồi bấm Phát. Quan sát các chấm nổi màu đổi theo từng bar mới, rồi thử sang C, D hoặc A khi đã đáp gọn ở giọng G.',
    },
  },
  check: [
    {
      question: 'E là bậc nào trên Am?',
      options: ['Root', 'Bậc 5', 'Bậc ♭3'],
      why: 'Am gồm A, C và E. E cao hơn A bảy nửa cung.',
    },
    {
      question: 'Điều gì thay đổi khi chuyển từ Am sang G mà bạn vẫn giữ nguyên box?',
      options: ['Những nốt thuộc hợp âm đang vang', 'Các phím trong box', 'Cách lên dây'],
      why: 'Hợp âm đổi bên dưới cùng các nốt của scale, nên vai trò của các nốt cũng đổi.',
    },
    {
      question: 'Nốt ngoài hợp âm có thể làm gì trong câu nhạc?',
      options: [
        'Tự đổi giọng của bài',
        'Dời phách 1',
        'Tạo độ căng trước khi đáp vào nốt của hợp âm',
      ],
      why: 'Thử chơi nốt ngoài hợp âm thật ngắn rồi nghe cảm giác lúc đáp vào một nốt thuộc hợp âm.',
    },
  ],
  canDo: [
    'Tôi nghe ra được nốt ngân ở cuối câu thuộc hợp âm hay nằm ngoài hợp âm.',
    'Tôi giữ tay trong box 1 của A minor pentatonic và đáp vào E trên Am, G trên G và A hoặc C trên F vào phách 1.',
    'Tôi đáp vào một nốt của hợp âm đúng phách 1 mỗi bar trên backing giọng G trưởng, rồi chọn một nốt khác của hợp âm ở vòng kế.',
  ],
};
