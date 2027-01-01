import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Hợp âm chặn: mọi giọng với hai shape',
  summary:
    'Dời shape E và A dây buông lên dọc cần đàn, dùng ngón trỏ làm capo để chơi ở mọi giọng.',
  goal: 'Sau buổi học này bạn có thể chơi F và Bm, và dời shape E cùng shape A dọc cần đàn để chơi I–IV–V và vi ở mọi giọng.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Các nốt trên dây 6: E F G A B C D ở các phím 0 1 3 5 7 8 10.',
    'Một phím là nửa cung.',
    'Capo nâng cao mọi hợp âm dây buông.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một hợp âm không chỉ nằm ở một chỗ trên cần đàn. Dời cùng các nốt đó lên cao hơn làm tiếng sáng hơn, chứ không đổi tên hợp âm.',
        'Mỗi câu phát một hợp âm dây buông trước, rồi một hợp âm chặn cùng loại trưởng hoặc thứ. Nghe xem root giữ nguyên hay đã đổi.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Hợp âm chặn là một shape dây buông được đẩy lên cao trên cần đàn, với ngón trỏ chặn ngang các dây như một chiếc capo di động.',
        'Hai shape dây buông đủ cho mọi hợp âm trưởng và thứ: shape E (root trên dây 6) và shape A (root trên dây 5).',
        'Dây 5 buông là A, nên ba phím đầu cho B♭ (phím 1), B (phím 2) và C (phím 3). Hạ bậc 3 xuống một phím ở cả hai shape để đổi sang thứ.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Lời khuyên thật lòng: hợp âm chặn cần vài tuần luyện, không phải vài phút. Dây bị rè hoặc tắt lúc đầu là bình thường—hãy ưu tiên tiếng root rõ và giữ đều nhịp.',
        'Đặt ngón trỏ ngay sát sau thanh phím, hơi xoay nhẹ sang mép bên ngón cái, và giữ ngón cái sau giữa cần đàn.',
        'Mẹo tìm I–IV–V ở mọi giọng: đặt I bằng shape E trên dây 6, IV bằng shape A ở cùng phím trên dây 5, và V bằng shape A cao hơn hai phím.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Giờ thêm vi để chơi I–V–vi–IV ở các giọng không có hợp âm dây buông dễ bấm. Từ hợp âm I ở shape E, vi nằm cao hơn V hai phím bằng shape Am (cùng shape với Bm)—hoặc thấp hơn I ba phím bằng shape Em.',
        'Phím bắt đầu: F ở dây 6 phím 1 (F–C–Dm–B♭), B♭ ở dây 6 phím 6 (B♭–F–Gm–E♭), và E♭ ở dây 5 phím 6 bằng shape A (E♭ ở 6, B♭ ở 6 shape E, Cm ở 3 shape Am, A♭ ở 4 shape E).',
      ],
    },
  },
  blocks: {
    same: {
      intro:
        'Bấm Cùng hợp âm và Hợp âm khác ở mục Nghe mẫu trước để so sánh G dây buông với G chặn (phím 3) và A chặn (phím 5). Sau đó bấm Bắt đầu và cố đạt ít nhất 6/8 câu đúng ngay lần đầu.',
      ask: 'Hợp âm thứ hai là cùng hợp âm hay hợp âm khác?',
      answers: {
        same: 'Cùng hợp âm',
        different: 'Hợp âm khác',
      },
      right: 'Đúng: {answer} ({first}, rồi {second}).',
      wrong:
        'Đó là {answer}: {first}, rồi {second}. Bạn sẽ nghe lại cả hai, rồi nghe hợp âm dây buông {second}.',
    },
    slide: {
      intro:
        'Kéo thanh Chặn ở phím từ 0 (E dây buông) lên phím 1 (F), phím 3 (G) và phím 5 (A), rồi bấm Quạt ở từng vị trí. Nhìn nốt root (1) trên dây 6 đặt tên cho hợp âm.',
    },
    eShape: {
      intro:
        'Chọn F (phím 1) và G (phím 3) ở mục Root, rồi đổi qua lại giữa Trưởng và m ở mục Biến thể. Xem nốt duy nhất trên dây 3 hạ một phím thành ♭3.',
    },
    aShape: {
      intro:
        'Bắt đầu ở C (phím 3), rồi chọn B♭ (phím 1) và B (phím 2) ở mục Root. Đổi B từ Trưởng sang m để xem Bm, và nhìn bậc 3 trên dây 2 hạ một phím thành ♭3.',
    },
    inF: {
      intro:
        'Bấm Quạt trên từng thẻ, rồi bấm F (shape E, phím 1) và B♭ (shape A, phím 1) trên đàn: gảy riêng dây root trước rồi mới quạt. Thẻ C hiện hợp âm C dây buông (root ở dây 5, phím 3); để tập shape V dạng chặn, dời shape B♭ lên hai phím tới phím 3.',
    },
    bm: {
      intro:
        'Bm là shape Am chặn ở phím 2 (nốt B trên dây 5, không gảy dây 6). Gảy riêng dây 5 trước, rồi quạt đến khi dây 5 đến dây 2 vang rõ.',
    },
    loop: {
      intro:
        'Bấm Phát, chờ bar đếm vào 1 2 3 4 rồi quạt I–IV–V–I ở giọng F (phím 1 → phím 1 → phím 3 → phím 1). Giảm Tempo hoặc chỉ quạt một cái ở phách 1 trước; sau hai vòng sạch tiếng, đổi Giọng sang B♭ và chơi cùng mẫu đó từ phím 6 (B♭ ở 6, E♭ ở 6, F ở 8).',
    },
    anyKey: {
      intro:
        'Màn hình chỉ hiện số La Mã. Bấm Phát, chờ đếm vào, giảm Tempo nếu 75 BPM còn nhanh, và quạt theo kiểu D-D-D-DU bên dưới các bar. Chơi đều hai vòng ở giọng F, rồi đổi Giọng sang B♭ và E♭.',
    },
  },
  check: [
    {
      question: 'Hợp âm chặn shape E ở phím 3 là hợp âm nào?',
      options: ['G', 'A', 'F'],
      why: 'Dây 6 ở phím 3 là nốt G, nên shape E chặn ở phím 3 là hợp âm G trưởng.',
    },
    {
      question: 'Bộ phận nào thay thế cho capo trong một hợp âm chặn?',
      options: ['Ngón cái của bạn.', 'Ngón trỏ của bạn.', 'Dây đeo đàn.'],
      why: 'Ngón trỏ của bạn đặt ngang qua các dây, thay thế cho nut hoặc capo.',
    },
    {
      question: 'Từ hợp âm I ở shape E, hợp âm IV nằm ở đâu?',
      options: ['Shape E, cao hơn hai phím.', 'Shape A, thấp hơn hai phím.', 'Shape A, ở cùng phím.'],
      why: 'Bậc 4 của bất kỳ root nào trên dây 6 nằm ngay ngang sang dây 5 ở cùng phím, chơi bằng shape A.',
    },
  ],
  canDo: [
    'Chơi F và Bm để hầu hết các dây đều vang rõ.',
    'Chơi sạch hai vòng I–IV–V–I ở giọng F.',
    'Tìm I, IV, V và vi dưới dạng hợp âm chặn ở một giọng tùy chọn.',
  ],
};
