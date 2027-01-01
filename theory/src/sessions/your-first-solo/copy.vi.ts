import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Bản solo đầu tiên của bạn',
  summary: 'Nghe để tìm giọng, xây câu theo vòng hợp âm và nghe lại một bản thu trọn vòng.',
  goal: 'Sau buổi này, bạn có thể dùng quy trình bốn bước để solo trên một bài mới và tự nghe để sửa một nốt đáp.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 20 phút.',
  recap: [
    'Giọng giúp bạn chọn scale. Hợp âm đang vang cho bạn nốt để đáp.',
    'Lặp lại tiết tấu của một motif ngắn để vẫn nhận ra motif khi các nốt thay đổi.',
  ],
  parts: {
    listen: {
      title: 'Nghe để tìm giọng',
      body: [
        'Bắt đầu với một backing giấu tên giọng. Nghe hợp âm bài hát về nghỉ ở cuối đoạn, rồi tìm root và xác định giọng trưởng hay thứ.',
      ],
    },
    understand: {
      title: 'Bốn bước để solo',
      body: [
        '1. Tìm root bằng cách ngân nốt bài hát về nghỉ rồi dò trên dây 6. 2. Chọn scale bằng cách thử hợp âm trưởng và thứ trên root đó—chọn pentatonic hợp tai, hoặc minor pentatonic thêm blue note cho blues.',
        '3. Lên ý cho câu: đếm qua cả vòng, chọn một nốt của hợp âm ở hai chỗ đổi hợp âm và chừa khoảng lặng quanh motif ngắn. 4. Chơi trọn vòng, đếm đều qua các dấu lặng, rồi nghe lại để so một nốt đáp với nốt của hợp âm ở gần đó.',
        'Với vòng G–D–Em–C, root G nằm ở phím 3 dây 6 nên G major pentatonic ở thế dây buông (phím 0–3) hợp với cả vòng. Nhắm A (bậc 5 của D) và G (bậc ♭3 của Em) để người nghe nhận ra chỗ đổi hợp âm.',
      ],
    },
    play: {
      title: 'Chơi qua các lần đổi hợp âm',
      body: [
        'Trước tiên nghe một đường nốt đơn đi theo từng hợp âm, rồi chơi motif bốn bar trên vòng G–D–Em–C bằng đàn của bạn.',
      ],
    },
    challenge: {
      title: 'Thu, so sánh và chơi trọn vòng',
      body: [
        'Trước tiên, bấm bản thu của bạn trên cần đàn màn hình để so một nốt đáp ngoài hợp âm với nốt của hợp âm. Số nốt của hợp âm chỉ để tham khảo cho bản thu đó.',
        'Sau đó, quay lại backing pop giọng G ở Phần 3 và solo trọn một vòng bốn bar trên đàn của bạn. Gọi tên hai chỗ đổi hợp âm bạn nhắm tới trước khi bấm Phát, đếm qua các dấu lặng đã định, nhắc lại motif và nghe kỹ cả hai nốt đáp.',
      ],
    },
  },
  blocks: {
    key: {
      intro:
        'Bấm Bắt đầu. Trước khi bấm Mở đáp án, ngân root, dò đúng phím trên dây 6 rồi quyết định giọng trưởng hay thứ và pentatonic phù hợp. Sau khi kiểm tra, bấm Tiếp theo để thử giọng ẩn còn lại.',
      ask: 'Nốt nào nghe như root? Hợp âm trưởng hay thứ trên nốt đó nghe hợp hơn?',
      answer:
        'Root {detail} ở phím {fret} dây 6. Bắt đầu với {detail} {answer} pentatonic. Bấm Nghe root, rồi bấm Nghe lại để thử scale đó trên backing.',
      replayAnswer: 'Nghe root',
    },
    scale: {
      intro:
        'Chọn Pop I–V–vi–IV (giọng G), bấm Phát backing rồi đổi Scale giữa Scale hợp và Scale sai để nghe vì sao chọn đúng scale lại quan trọng. Thử thêm Blues 12-bar, Rock i–VII–VI–VII và Jazz ii–V–I—nghe màu sáng hơn của major pentatonic trên blues và các nốt bổ sung của major scale trong jazz. Bấm Dừng trước khi sang phần tiếp theo.',
    },
    guide: {
      intro:
        'Chọn Pop I–V–vi–IV (giọng G), giữ Phát đường nốt ở chế độ Bật rồi bấm Phát backing. Nghe nốt đơn ở đầu mỗi bar, sau đó chuyển Phát đường nốt sang Tắt và tự chơi các nốt đích phách 1 đó trên đàn. Thử thêm một vòng với phong cách khác.',
    },
    pop: {
      intro:
        'Giữ Giọng ở G và bấm Phát (hạ Tempo xuống 70 BPM nếu 88 còn nhanh). Chơi hai nốt vào phách 1–2 và đếm thầm phách 3–4 ở mỗi bar: G (dây 3 buông, 1) → B (dây 2 buông, 3) trên G; A (phím 2 dây 3, 5) → B (dây 2 buông) trên D; G (dây 3 buông, ♭3) → B (dây 2 buông, 5) trên Em; E (phím 2 dây 4, 3) → G (dây 3 buông, 5) trên C. Nhắm chơi gọn hai vòng ở G, rồi thử C, D hoặc A theo các bậc của hợp âm đang sáng.',
    },
    record: {
      intro:
        'Chọn Pop I–V–vi–IV (giọng G) và hạ Tempo nếu cần thêm thời gian bấm. Bấm Thu rồi bấm motif bốn bar ở trên, nhưng ở bar 2 (D) thử bấm phím 2 dây 4 (E, chấm không ghi số) thay cho phím 2 dây 3 (A, ghi số 5) để bar 2 hiện dấu chéo. Hết vòng, bấm Nghe lại cho cả Bản của bạn và Đã sửa chỗ đáp để so sánh bar D, chọn nốt đáp bạn thích rồi bấm Thu lại với nốt đó.',
    },
  },
  check: [
    {
      question: 'Điều gì giúp bạn chọn pentatonic cho một bài chưa biết?',
      options: [
        'Tìm root rồi thử trưởng và thứ.',
        'Bắt đầu ở phím cao nhất.',
        'Giữ tempo của bài vừa chơi.',
      ],
      why: 'Root cho biết vị trí đặt box. Giọng và phong cách giúp bạn chọn scale.',
    },
    {
      question: 'Vì sao A nghe hợp khi sang D trong vòng pop giọng G?',
      options: ['Đó là root của giọng.', 'Đó là bậc 3 của Em.', 'Đó là bậc 5 của D.'],
      why: 'Bạn chọn A từ hợp âm sắp tới. Đó là bậc 5 của D.',
    },
    {
      question: 'Bạn nghe được gì khi so bản thu của mình với Đã sửa chỗ đáp?',
      options: [
        'Tốc độ chơi từng nốt.',
        'Một nốt gần đó của hợp âm làm thay đổi tiếng đáp ra sao.',
        'Số dấu lặng cần lấp đầy.',
      ],
      why: 'Đã sửa chỗ đáp dời nốt đầu bar tới nốt của hợp âm gần nhất khi nốt đó nằm ngoài hợp âm. Hãy nghe để chọn nốt đáp bạn thích.',
    },
  ],
  canDo: [
    'Trên đàn của mình, tôi giữ được vị trí qua cả vòng, kể cả các dấu lặng.',
    'Tôi nhắc lại một motif mà mình vẫn nhận ra.',
    'Tôi xác định trước hai chỗ đổi hợp âm và nghe được nốt đáp mình đã chọn ở cả hai chỗ.',
  ],
  practiceLabel: 'Tập 12-bar blues giọng A trong app Luyện tập →',
};
