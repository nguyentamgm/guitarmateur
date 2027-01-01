import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Giọng và mode',
  summary: 'Dời box 1 sang mọi giọng và chơi major hoặc minor pentatonic.',
  goal: 'Dùng box 1 cho giọng trưởng và giọng thứ bằng tai, và đổi giọng trên dây 6.',
  needs: 'Một cây đàn đã lên dây và một miếng gảy. Khoảng 15–20 phút.',
  recap: [
    'Ở A minor pentatonic, box 1 bắt đầu từ root A tại phím 5 dây 6 với năm nốt: A, C, D, E và G.',
    'Mỗi giọng trưởng có một relative minor thấp hơn 3 phím trên dây 6 (C trưởng và A thứ dùng chung một bộ nốt).',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Bạn sẽ nghe một hợp âm trưởng, tiếp theo là năm nốt pentatonic đi lên từ root của hợp âm đó. Chú ý nốt thứ hai và thứ ba: major pentatonic hòa sáng vào hợp âm, còn minor pentatonic nghe hơi chỏi với chất blues.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Một shape box 1 dùng được cho mọi giọng. Muốn đổi giọng, trượt cả shape dọc dây 6 đến phím bắt đầu mới. Muốn đổi giữa thứ và trưởng, đổi nốt bạn coi là root bên trong shape.',
        'Một quy tắc gọn cho cả ba kiểu bài: bài giọng thứ hoặc blues (thường dùng hợp âm dominant 7), đặt box 1 ngay trên root của bài; bài giọng trưởng tươi sáng, đặt box 1 thấp hơn 3 phím ở relative minor.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'So sánh 1 · Cùng box, khác root: Cả hai backing bên dưới đều mở đầu bằng box 1 ở phím 0–3 (E, G, A, B, D). Kết câu ở E trên backing rock giọng E thứ, rồi dùng đúng các phím đó và kết ở G trên backing đệm quạt giọng G trưởng để nghe sắc thái đổi hẳn.',
        'So sánh 2 · Cùng root, khác mode: Chọn Giọng A ở cả hai backing. Backing rock đặt box 1 ở phím 5–8 (A minor pentatonic); backing đệm quạt lùi box 1 xuống 3 phím ở phím 2–5 (A major pentatonic) trong khi A vẫn sáng bậc 1.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Áp dụng quy tắc vừa học cho các bài giọng thứ, giọng trưởng và blues ngẫu nhiên. Tìm root của bài trên dây 6 trước, rồi quyết định box 1 đặt ngay trên root đó (thứ hoặc blues) hay lùi 3 phím (trưởng).',
      ],
    },
  },
  blocks: {
    mode: {
      intro:
        'Nghe thử Minor pentatonic và Major pentatonic ở mục Nghe mẫu trước, rồi bấm Bắt đầu. Nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu.',
      ask: 'Bạn vừa nghe pentatonic nào?',
      answers: { minorPenta: 'Minor pentatonic', majorPenta: 'Major pentatonic' },
      right: 'Đúng. Bạn vừa nghe {answer} trên {detail}.',
      wrong: 'Đó là {answer} trên {detail}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    keys: {
      intro:
        'Bấm Nghe cùng câu ở A thứ và B thứ: box 1 trượt lên 2 phím từ phím 5 (A) sang phím 7 (B) với đúng cùng thế ngón. Sau đó chọn một giọng khác ở trên, như G (phím 3), rồi chơi box 1 từ phím đó trên dây 6.',
    },
    home: {
      intro:
        'Đổi Root qua lại giữa A thứ và C trưởng. Không chấm nào di chuyển—cùng năm nốt (A, C, D, E, G) phục vụ cả hai scale, chỉ có root đổi chỗ. Chơi box 1 ở phím 5 trên đàn, kết một lần ở A (phím 5 dây 6) rồi kết ở C (phím 8 dây 6) để nghe sắc thái đổi.',
    },
    major: {
      intro:
        'Để chơi major pentatonic trên cùng một root, đặt box 1 thấp hơn 3 phím ở relative minor và coi root trưởng bên trong shape là bậc 1. Với G trưởng đang chọn sẵn, bấm Từ root tới root trên drone để nghe box 1 ở phím 0 (E) vang màu trưởng quanh G (phím 3). Sau đó chọn A ở trên: box 1 dời về phím 2 (F♯), còn root A nằm ở phím 5 dây 6, phím 2 dây 3 và phím 5 dây 1.',
    },
    rockTrack: {
      intro:
        'Backing rock ở giọng E thứ (Em – Em – Am – Am), box 1 ở phím 0–3. Bấm Phát (giảm tempo nếu 84 BPM còn nhanh), chơi các câu ngắn đúng nhịp và đáp vào các nốt của hợp âm đang sáng—như dây 6 buông (E) ở Em và dây 5 buông (A) ở Am. Nhắm chơi gọn hai vòng bốn bar, rồi chọn A, G hoặc C để trượt nguyên box sang giọng mới.',
    },
    strumTrack: {
      intro:
        'Backing đệm quạt ở giọng G trưởng (G – D – Em – C), box 1 ở phím 0–3 (đặt ở E, thấp hơn G ba phím). Bấm Phát và chơi đúng box phím 0–3 đó, nhưng kết câu ở root G đang sáng (phím 3 dây 6 hoặc dây 3 buông) để nghe rõ màu trưởng. Nhắm chơi gọn hai vòng, rồi đổi Giọng sang C (phím 5–8) hoặc A (phím 2–5).',
    },
    choose: {
      intro:
        'Bấm Phát vamp, bấm vào phím bắt đầu của box 1 trên dây 6, rồi bấm Nghe scale trên vamp và chơi box 1 trên đàn theo nền vamp. Nhắm trả lời đúng 5 câu liên tiếp.',
    },
  },
  check: [
    {
      question: 'Scale minor pentatonic nào dùng chung các nốt với C major pentatonic?',
      options: ['E minor pentatonic', 'A minor pentatonic', 'D minor pentatonic'],
      why: 'A là relative minor của C, nằm thấp hơn C đúng 3 phím trên cần đàn.',
    },
    {
      question: 'Khi chơi bài giọng trưởng, bạn đặt box 1 lùi xuống mấy phím so với root của bài?',
      options: ['2 phím', '3 phím', '5 phím'],
      why: 'Box 1 bắt đầu ở root của relative minor, luôn thấp hơn root của giọng trưởng 3 phím.',
    },
    {
      question: 'Vì sao có thể dùng minor pentatonic trên vòng blues ở giọng trưởng?',
      options: [
        'Vì bậc ♭3 nghe hơi căng trên nền hợp âm trưởng, tạo nên chất blues',
        'Vì minor pentatonic không có root',
        'Vì bài blues không bao giờ dùng hợp âm dominant 7',
      ],
      why: 'Bậc ♭3 của scale nghe chỏi với bậc 3 trưởng của hợp âm, tạo nên chất gai góc đặc trưng của blues.',
    },
  ],
  canDo: [
    'Tôi có thể nghe và phân biệt câu pentatonic sáng (major) hay đậm chất blues (minor) trên nền hợp âm trưởng.',
    'Tôi có thể đặt đúng box 1 trên dây 6 cho bài giọng thứ, giọng trưởng và blues ở bất kỳ giọng nào.',
    'Tôi có thể chơi box 1 đúng nhịp trên backing rock giọng E thứ và backing đệm quạt giọng G trưởng, rồi đổi giọng trên cần đàn.',
  ],
};
