import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Guide tone khi đổi hợp âm',
  summary: 'Dùng bậc 3 và bậc 7 để nghe rõ chỗ đổi hợp âm trong một câu ngắn.',
  goal: 'Đáp vào bậc 3 của hợp âm mới ở phách 1 bằng cách dịch một phím trong vòng blues giọng A.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Công thức dominant 7 là 1, 3, 5 và ♭7.',
    'Trong vòng blues cơ bản giọng A, D7 xuất hiện lần đầu ở bar 5.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Mỗi lượt quạt hai hợp âm dominant 7 (I7 rồi IV7) kèm một nốt lead ngân dài trên mỗi hợp âm. Nốt đầu tiên là root của giọng. Khi hợp âm thứ hai vang lên, nghe xem nốt lead đi xuống bậc 3 của hợp âm mới hay giữ nguyên cao độ cũ.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Bậc 3 và bậc 7 là các guide tone: chúng báo chỗ đổi hợp âm rõ hơn root hay bậc 5. Trong box 1 của A minor blues scale không có bậc 3 trưởng của A7, D7 và E7, nên đường nốt bên dưới dùng bậc ♭7 của từng hợp âm thay vào.',
        'Để lấy bậc 3 trưởng của D7 (F♯), bạn chỉ cần dịch một phím ra ngoài box 1. Hai shape ba nốt bên dưới đặt root, bậc 3 và ♭7 lên ba dây 3, 2 và 1 để bạn nghe dây 2 lùi nửa cung từ G (♭7 của A7) xuống F♯ (bậc 3 của D7).',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Phát backing shuffle giọng A. Ở bar 4 (A7), gảy và hát G ở phím 8 dây 2 (bậc ♭7 của A7). Đúng phách 1 của bar 5 (D7), lùi một phím xuống F♯ ở phím 7 dây 2 (bậc 3 của D7) và để nốt ngân. Nghỉ qua bar 6–12—hoặc đón F♯ thêm một lần ở phách 1 của bar 10—cho tới khi đáp gọn hai vòng liên tiếp.',
        'Sang lượt kế, thử giữ A ở phím 5 dây 1 qua cả bar 4 và bar 5, rồi so sánh xem đường G → F♯ báo hiệu D7 rõ hơn bao nhiêu.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Cuộn lên phát lại backing giọng A ở phần Chơi. Giữ tay trên dây 2 để kết một câu ngắn qua chỗ đổi hợp âm: gảy E (phím 5) ở phách 3 và G (phím 8) ở phách 4 của bar 4, rồi đáp F♯ (phím 7) đúng phách 1 của bar 5 và để nốt ngân. Hát F♯ trước khi gảy và đặt mục tiêu gọn hai vòng liên tiếp.',
        'Khi đã nghe và đáp chắc chỗ đổi hợp âm trong blues giọng A, thử vòng ii–V–I giọng C bên dưới để áp dụng cùng cách dịch một phím ♭7 → bậc 3 trong bối cảnh mới.',
      ],
    },
  },
  blocks: {
    third: {
      intro:
        'Giữ Giọng ở A (A7 → D7), nghe cả hai lựa chọn ở mục Nghe mẫu trước rồi mới bấm Bắt đầu. Dùng Nghe lại bất cứ lúc nào, và đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu ở giọng A trước khi đổi giọng khác hoặc Tất cả.',
      ask: 'Khi đổi hợp âm, nốt lead sang bậc 3 của hợp âm mới hay giữ root của giọng?',
      answers: { third: 'Sang bậc 3', root: 'Giữ root' },
      right: 'Đúng. Ở {detail}: {answer}.',
      wrong: 'Ở {detail}: {answer}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    guide: {
      intro:
        'Giữ Backing ở Blues 12-bar giọng A với Phát đường nốt đang Bật, rồi bấm Phát backing. Nhìn đường nốt chuyển giữa các bậc ♭7 của từng hợp âm (G trên A7, C trên D7, D trên E7). Tắt Phát đường nốt một lần để tự gảy các nốt đích đó.',
    },
    one: {
      intro:
        'Bấm Quạt để nghe thế A7 ba nốt trên dây 3–2–1 (phím 6–8–5; bỏ qua dây 6–4 đánh dấu ×). Bấm chấm ♭7 ở phím 8 dây 2 để nghe riêng và hát G.',
    },
    four: {
      intro:
        'Bấm Quạt để nghe thế D7 ba nốt trên dây 3–2–1 (phím 7–7–8), và bấm chấm 3 ở phím 7 dây 2 để hát F♯. Đổi qua lại giữa hai shape và nghe dây 2 lùi nửa cung từ G xuống F♯.',
    },
    blues: {
      intro:
        'Giữ Giọng ở A (hạ Tempo xuống 65–70 BPM nếu 80 BPM hơi nhanh) rồi bấm Phát. Các chấm nốt đích đánh dấu bậc 3 và ♭7 đổi theo từng bar: F♯ (nằm ngoài box A minor blues) sẽ hiện ở phím 7 dây 2 khi tới bar 5 (D7). Bấm vào từng chấm để nghe, và thử sang E hoặc G khi đã quen giọng A.',
    },
    jazz: {
      intro:
        'Bài tập thêm ii–V–I ở giọng C (Dm–G7–C–C): hạ Tempo nếu 88 BPM hơi nhanh rồi bấm Phát. Khi tới bar 2 (G7), tìm B ở phím 7 dây 1 (bậc 3) và F ở phím 6 dây 2 (♭7). Gảy F vào phách 1 của bar 2 (G7), rồi lùi một phím về phím 5 dây 2 (E, bậc 3 của C) đúng phách 1 của bar 3.',
    },
  },
  check: [
    {
      question: 'Nốt nào là bậc 3 của D7?',
      options: ['G', 'A', 'F♯'],
      why: 'F♯ cao hơn D một quãng 3 trưởng. Nốt đó nằm ở phím 7 dây 2.',
    },
    {
      question: 'G có vai trò gì trên A7?',
      options: ['Bậc 3', 'Bậc ♭7', 'Bậc 5'],
      why: 'Đường guide tone bắt đầu ở ♭7 của A7 rồi đi tới bậc 3 của D7.',
    },
    {
      question: 'Đáp vào F♯ lúc nào thì chỗ đổi hợp âm rõ nhất?',
      options: ['Phách 1 của D7', 'Phách 1 của A7', 'Phách 4 ngay trước D7'],
      why: 'Phách mạnh của hợp âm mới làm bậc 3 nghe rõ và báo hiệu hợp âm đã đổi.',
    },
  ],
  canDo: [
    'Tôi nghe ra được nốt lead sang bậc 3 của hợp âm mới hay giữ root của giọng khi I7 chuyển sang IV7.',
    'Tôi hát được G–F♯ và chơi được hai nốt đó trên dây 2 (phím 8–7) vào phách 1 khi A7 chuyển sang D7.',
    'Tôi dẫn vào F♯ bằng E (phách 3) và G (phách 4) của bar 4 trên dây 2 rồi đáp gọn vào phách 1 của D7.',
  ],
};
