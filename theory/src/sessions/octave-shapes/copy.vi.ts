import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Tìm root bằng shape quãng 8',
  summary: 'Từ một root trên dây 6, tìm hai nốt cùng tên cao hơn trên dây 4 và dây 2.',
  goal: 'Nghe ra quãng 8 và dùng shape quãng 8 để tìm lại root ở phần cao của cần đàn.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: ['A ở phím 5 dây 6 là root của A minor pentatonic.', 'Mỗi phím là một nửa cung.'],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Gảy A ở phím 5 dây 6 rồi ngân nga A cao hơn một quãng 8. Gảy lại nốt A thấp đó rồi gảy phím 7 dây 5 (E). Lặp lại từ nốt A thấp, lần này gảy phím 7 dây 4 (A). Nốt trên của cặp nào khớp với A bạn vừa hát?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Từ A ở phím 5 dây 6, chuyển sang dây 4 và tiến hai phím về phía thân đàn (+2). Gảy phím 7: bạn gặp lại A, cao hơn 12 nửa cung. Quãng 5 chỉ cách nốt đầu 7 nửa cung, nên từ A bạn sẽ tới E.',
        'Từ phím 7 dây 4, thử đoán A kế tiếp nằm ở đâu trên dây 2. Lần này bạn đi qua cặp dây G–B. Hai dây này cách nhau 4 nửa cung, còn các cặp dây kề khác cách nhau 5. Vì vậy cần tiến thêm một phím (+3): A nằm ở phím 10 dây 2. Quy tắc này gọi là G–B shift.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Chơi ba nốt A trên đàn của bạn: dây 6 phím 5, dây 4 phím 7, dây 2 phím 10, rồi quay ngược xuống. Sau đó bắt đầu từ G ở phím 3 dây 6 và dùng lại cùng hai shape đó (+2 sang dây 4 phím 5, +3 sang dây 2 phím 8). Hát nốt kế tiếp trước khi gảy để tự kiểm tra.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bấm Bắt đầu để nghe một root và thấy phím xuất phát trên dây 6. Chơi hai quãng 8 tiếp theo trên dây 4 và dây 2 trên đàn trước khi bấm Mở đáp án. Bấm Nghe lại để so từng nốt của mình với ba nốt mẫu, và thử ít nhất bốn root khác nhau cho đến khi bấm đúng trước khi mở đáp án.',
      ],
    },
  },
  blocks: {
    pair: {
      intro:
        'Nghe thử Quãng 8 và Quãng 5 ở mục Nghe mẫu trước, rồi bấm Bắt đầu. Mỗi cặp vang từng nốt rồi vang cùng lúc: ngân nga nốt thấp cao lên một quãng 8 và nghe xem nốt thứ hai có khớp không. Nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu.',
      ask: 'Bạn nghe quãng nào?',
      answers: { octave: 'Quãng 8', fifth: 'Quãng 5' },
      right: 'Đúng. Từ {detail}, bạn vừa nghe {answer}.',
      wrong: 'Đó là {answer} từ {detail}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    grid: {
      intro:
        'Bấm Phát từng cặp. Khi nốt bấm cùng cao độ với dây buông kế bên, hãy nhìn số phím: mọi cặp đều dùng phím 5, trừ cặp G sang B chỉ cần phím 4.',
    },
    octaves: {
      intro:
        'A đã được chọn sẵn. Bấm lần lượt ba chấm A ở phím 5, 7 và 10 trên dây 6, 4 và 2 (hoặc bấm Chơi tất cả), và thử thêm A ở phím 5 dây 1: cao hơn dây 6 đúng hai quãng 8. Sau đó chọn G để thấy các đường +2 và +3 vẫn giữ nguyên.',
    },
    homes: {
      intro:
        'Chuyển Tên nốt sang Hiện để xem và nghe các nốt tự nhiên trên dây 6, rồi chuyển sang Ẩn và tìm đúng ít nhất 5 câu liên tiếp ngay lần đầu. Mỗi khi tìm đúng, hãy gảy hai quãng 8 tiếp theo của nốt đó trên dây 4 và dây 2 trên đàn của bạn.',
    },
    roots: {
      intro: 'Đi +2 phím từ dây 6 sang dây 4, rồi +3 phím từ dây 4 sang dây 2 theo G–B shift.',
      ask: 'Bắt đầu ở {detail}, dây 6 phím {start}. Bạn tìm được hai nốt cùng tên ở đâu?',
      answer: '{detail} ở dây 6 phím {start}, dây 4 phím {middle}, rồi dây 2 phím {high}.',
    },
  },
  check: [
    {
      question: 'Quãng nào đưa A lên nốt A kế tiếp?',
      options: ['Quãng 5', 'Quãng 8', 'Quãng 4'],
      why: 'Sau 12 nửa cung, ta gặp lại nốt cùng tên ở quãng 8 cao hơn.',
    },
    {
      question: 'Từ dây 4 sang dây 2, vì sao shape quãng 8 phải tiến ba phím?',
      options: [
        'Dây 2 dày hơn dây 4',
        'Mỗi phím cao lên một cung',
        'Cặp dây G–B cách nhau 4 nửa cung',
      ],
      why: 'Khoảng cách giữa G và B nhỏ hơn các cặp dây kề khác một nửa cung. Tiến thêm một phím bù lại khoảng đó.',
    },
    {
      question: 'Hai nốt ở cùng phím trên dây 6 và dây 1 cách nhau bao xa?',
      options: ['Hai quãng 8', 'Một quãng 8', 'Một quãng 5'],
      why: 'Dây 6 và dây 1 đều lên dây E, cách nhau hai quãng 8. Bấm cùng phím giữ nguyên khoảng cách đó.',
    },
  ],
  canDo: [
    'Tôi có thể nghe và phân biệt quãng 8 với quãng 5 từ cùng một nốt thấp.',
    'Từ một root trên dây 6, tôi tìm được hai quãng 8 trên dây 4 và 2 trước khi xem đáp án.',
  ],
};
