import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Blue note',
  summary: 'Nghe ♭5 nằm giữa hai nốt quen thuộc và dùng nó trong một lick ngắn trên vòng blues.',
  goal: 'Nghe ra nốt thêm vào trong minor blues scale và dùng nốt đó để dẫn tới nốt đáp.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'A minor pentatonic có A, C, D, E và G.',
    'Hợp âm đầu tiên của 12-bar blues giọng A là A7.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Trên dây 5, chơi D–E ở phím 5 và 7. Sau đó chơi D–E♭–E ở phím 5, 6 và 7, giữ phách thật đều. Nghe nốt chen giữa D và E, rồi để ý độ căng dịu xuống khi bạn đáp vào E.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Thêm ♭5 vào minor pentatonic sẽ được minor blues scale (1 ♭3 4 ♭5 5 ♭7). Ở giọng A, ♭5 là E♭, nằm giữa D (4) và E (5). Hãy dùng nó như một passing note: lướt qua nó để vào E hoặc D chứ đừng dừng hẳn trên nó.',
        'Bạn từng nghe kiểu căng thứ hai của blues ở buổi 18 khi C (♭3) nghe chỏi với C♯ (bậc 3 trưởng trong A7). Quạt open chord A7, rồi gảy C ở phím 3 dây 5 trong khi các dây mảnh còn ngân. Độ chỏi đó đến từ hai nốt vang cùng lúc, còn E♭ vẫn kéo về E ngay cả khi bạn đàn một mình.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Giữ tay trong box 1 của A minor blues: trên dây 5, đặt ngón trỏ ở D (phím 5), ngón giữa ở E♭ (phím 6) và ngón áp út ở E (phím 7). Ở bar 1 (A7), gảy D ở phách 1 rồi đáp vào E ở phách 2 và để E ngân hết bar. Sang bar 2 (A7), chơi D–E♭–E sao cho E♭ chỉ lướt qua rồi vào E, và để E ngân.',
        'Lặp lại cặp hai bar đó ở bar 3–4, hoặc nghỉ và đếm theo cho tới khi A7 quay lại. Nhắm chơi gọn hai lượt đúng nhịp với E♭ lướt nhẹ và E đáp chắc, rồi thử đi xuống (E–E♭–D về C hoặc A) hoặc chuyển sang giọng G hay E.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Nghe lick mở đầu bốn nốt (A–D–E♭–E) và hát nốt đáp là E. Chơi lại trên đàn—phím 5 dây 6, rồi phím 5, 6 và 7 trên dây 5—giữ E ngân ở cuối và chú ý phím 6 (E♭) tạo độ căng thoáng qua ngay trước khi vào E.',
        'Sau khi kiểm tra lick mở đầu trên sơ đồ, tiếp tục nghe và chơi lại thêm ba câu bốn nốt nữa trong box 1 bằng tai. Dò từng câu trên đàn trước rồi mới bấm các chấm để kiểm tra.',
      ],
    },
  },
  blocks: {
    phrase: {
      intro:
        'Nghe thử Có ♭5 và Chỉ có nốt pentatonic ở mục Nghe mẫu trước rồi bấm Bắt đầu. Lắng nghe ba nốt liên tiếp cách nhau từng nửa cung: nốt ở giữa là ♭5, có thể đi lên hoặc đi xuống. Đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu.',
      ask: 'Câu vừa nghe có đi qua ♭5 không?',
      answers: { withBlue: 'Có ♭5', plain: 'Chỉ có nốt pentatonic' },
      right: 'Đúng. {answer} ở giọng {detail}.',
      wrong: 'Đó là {answer} ở giọng {detail}. Nghe so sánh: {other} trước, rồi {answer}.',
    },
    blue: {
      intro:
        'Giữ Box ở 1 rồi bấm Phát câu nhạc khi Blue note đang Bật, sau đó chuyển Blue note sang Tắt và phát lại. Nhìn sơ đồ đi lên qua D (4) và E♭ (♭5) tới E (5) rồi quay xuống, hoặc bấm từng chấm để nghe riêng từng nốt.',
    },
    backing: {
      intro:
        'Giữ Giọng ở A, hạ Tempo nếu 84 BPM còn nhanh, rồi bấm Phát. Nhìn bar đang sáng để bắt đầu ở bar 1 (A7); sơ đồ đổi số bậc theo hợp âm đang vang, còn ♭5 vẫn nằm ở phím 6 dây 5. Chuyển Giọng sang G hoặc E khi muốn dời cùng box đó sang giọng khác.',
    },
    echo: {
      intro:
        'Bấm Bắt đầu để nghe lick mở đầu. Nốt đầu tiên sẽ sáng trên cần đàn (1, phím 5 dây 6); bấm lần lượt ba nốt tiếp theo trên sơ đồ (4, ♭5 và 5 ở phím 5, 6 và 7 dây 5). Bấm Nghe lại bất cứ lúc nào, rồi bấm Tiếp theo cho ba câu mới bắt đầu từ chấm đang sáng.',
      ask: 'Bạn chơi lại được lick trong box 1 không?',
      right: 'Đúng nốt rồi. Tìm nốt tiếp theo, hoặc bấm Tiếp theo khi nút hiện ra.',
      higher: 'Nốt tiếp theo cao hơn. Bấm Nghe lại và thử một chấm cao hơn.',
      lower: 'Nốt tiếp theo thấp hơn. Bấm Nghe lại và thử một chấm thấp hơn.',
      done: 'Bạn đã chơi lại đủ bốn câu. Thử lại lick mở đầu trên đàn một lần nữa và nghe nốt E dịu xuống ở cuối câu.',
    },
  },
  check: [
    {
      question: 'Thêm nốt nào vào A minor pentatonic để được A minor blues scale?',
      options: ['E♭ (♭5)', 'C♯ (3)', 'B (2)'],
      why: 'E♭ là blue note được thêm vào giữa D và E.',
    },
    {
      question: 'Trong A minor blues, ♭5 (E♭) thường đóng vai trò gì trong một lick?',
      options: [
        'Nốt nghỉ để ngân dài ở cuối bar',
        'Nốt thay thế cho root A',
        'Passing note lướt qua để dẫn vào E (5) hoặc D (4)',
      ],
      why: '♭5 tạo độ căng thoáng qua; đi nửa cung sang E (5) hoặc D (4) giúp độ căng dịu xuống.',
    },
    {
      question: 'Khi bạn gảy C trên nền A7, nốt nào trong hợp âm nghe chỏi với C?',
      options: ['A', 'C♯', 'E'],
      why: 'C♯ là bậc 3 trưởng của A7, cao hơn bậc ♭3 bạn chơi một nửa cung.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được câu nhạc có đi qua ♭5 hay chỉ dùng nốt pentatonic.',
    'Tôi chơi được D–E và D–E♭–E trong box 1 trên nền backing A blues, lướt nhẹ qua E♭ và đáp chắc vào E.',
    'Tôi hát được nốt đáp E, chơi lại lick mở đầu trên đàn và nghe dò được các câu mới trong box 1.',
  ],
};
