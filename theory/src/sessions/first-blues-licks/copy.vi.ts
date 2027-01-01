import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Lick blues đầu tiên',
  summary: 'Dùng ba nốt quen thuộc để mở câu gọi rồi đáp lại trên nhịp shuffle.',
  goal: 'Đổi tiết tấu của một lick ngắn, đáp đúng lúc và đổi nốt đáp ở vòng sau.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Trong box 1, A và C ở phím 5 và 8 trên dây 6. D ở phím 5 trên dây 5.',
    'Mỗi bar trong vòng shuffle này có bốn phách đều. Lắng nghe tiếng “và” giữa hai lần gõ chân.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Đếm 1–2–3–4 và chơi A–C–D ở phách 1, 2 và 3, rồi nghỉ ở phách 4. Sang bar sau, đáp lại bằng D–C–A và giữ A hai phách. Hát nốt D cuối câu gọi rồi hát nốt A cuối câu đáp. Nốt nào nghe như đã về tới nơi?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Câu gọi đưa ra một ý ngắn dễ nhớ. Bạn có thể đáp bằng cùng các nốt theo thứ tự mới rồi về root để câu nghe có điểm dừng. Vẫn đếm qua các dấu lặng để mỗi câu có chỗ vang lên rõ ràng.',
        'Chỗ nốt bắt đầu và độ ngân quan trọng không kém việc chọn nốt nào. Bên dưới, hãy nghe dấu lặng định hình một bar ra sao, rồi nghe một lick blues hai bar chừa hai bar trống cho câu đáp.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Giữ cùng ba nốt — A (dây 6, phím 5), C (phím 8), D (dây 5, phím 5) — và thử ba tiết tấu. Kiểu đầu (bar 1): chơi A–C–D vào phách 1, 2 và 3, rồi nghỉ ở phách 4. Kiểu hai (bar 2): dời cả ba nốt sang tiếng “và” — bỏ trống phách 1, rồi gảy A, C và D vào tiếng “và” của phách 1, 2 và 3.',
        'Kiểu ba (bar 3–4): gảy A ở phách 1, C ở phách 2, nghỉ ở phách 3, rồi gảy D ở phách 4. Thử hai cách kết khi vẫn đếm y hệt “1 2 3 4”: (a) để D ngân qua vạch bar tới hết phách 1 của bar 4 rồi ngắt ở phách 2, sau đó (b) ngắt D gọn ngay tại vạch bar. Nghe sự khác biệt ở phách 1 khi tay không gảy thêm.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Đếm thành tiếng theo khuôn 12 bar: nghe câu gọi ở bar 1–2 rồi đáp trên đàn ở bar 3–4. Dùng đúng các nốt box 1 trên dây 5 và 6: gảy D (dây 5, phím 5) ở phách 1 và C (dây 6, phím 8) ở phách 2 của bar 3, nghỉ ở phách 3 và 4, rồi đáp vào A (dây 6, phím 5) ở phách 1 của bar 4 và ngân hai phách. Chừa trống phách 3 và 4 để câu gọi mới vào rõ ở bar 5.',
        'Tiếp tục đối đáp như vậy: nghe ở bar 5–6 và 9–10, đáp ở bar 7–8 và 11–12. Sang vòng 12 bar thứ hai, giữ D và C rồi đổi nốt đáp sang E (dây 5, phím 7). Bạn đã đạt khi chơi trọn cả hai vòng mà không đè lên câu gọi kế tiếp.',
      ],
    },
  },
  blocks: {
    ending: {
      intro:
        'Dùng Nghe mẫu trước để so hai kiểu kết trên A–C–D, rồi bấm Bắt đầu cho 8 câu hỏi. Để ý dấu lặng ở phách 4, rồi nghe xem câu sau đi ngược xuống ngân root hay lặp lại câu gọi. Đặt mục tiêu đúng từ 6 câu trở lên ở lần thử đầu.',
      ask: 'Câu thứ hai đáp lại hay lặp lại câu gọi?',
      answers: { response: 'Đáp về root', repeat: 'Lặp lại' },
      right: 'Đúng: {answer} ({detail} minor pentatonic).',
      wrong:
        'Đó là {answer} ({detail} minor pentatonic). Nghe lại cả hai bar: lặp lại sẽ dừng ở cùng nốt cao hơn, còn đáp về root sẽ đi ngược xuống và ngân root.',
    },
    lengths: {
      intro:
        'Nốt đen đang được chọn sẵn. Bấm thanh thứ tư để đổi phách 4 thành dấu lặng, rồi bấm Bắt đầu và giữ nhịp gõ chân qua phách trống.',
    },
    legato: {
      intro:
        'Chọn Lick rồi bấm Lick trên nền 12-bar. Nghe cú bend ở đầu (7b9 trên dây 3) và cú slide vào nốt root A ngân dài (/7~ trên dây 4). Đếm hai bar chừa trống sau mỗi câu lick (bar 3–4, 7–8 và 11–12) — đó là chỗ cho câu đáp.',
    },
    rhythms: {
      intro:
        'Bấm Nghe ba cách chơi để nghe cả ba tiết tấu chơi thẳng theo tiếng click (bấm từng số trên tab để nghe cao độ). Bar 4 không có số mới vì nốt D từ phách 4 của bar 3 ngân qua phách 1 của bar 4 — giữ nhịp gõ chân qua cả bar này.',
      label: 'Ba cách chơi A–C–D theo tiết tấu',
      play: 'Nghe ba cách chơi',
    },
    backing: {
      intro:
        'Bấm Phát trên backing shuffle giọng A (kéo Tempo chậm lại nếu 84 BPM hơi nhanh) và tập lần lượt cả ba tiết tấu. Trên nhịp shuffle, tiếng “và” rơi muộn theo cảm giác dài–ngắn. Khi từng kiểu đã vững ở giọng A, thử đổi sang giọng E, G hoặc D theo box 1 trên cần đàn.',
    },
    exchange: {
      intro:
        'Bấm Phát (kéo chậm Tempo nếu cần) và nhìn dòng báo bên dưới các bar chuyển từ Nghe câu gọi sang Đến lượt bạn đáp. Câu gọi mở đầu bằng A–C–D (hammer-on vào D), đi qua E♭ lên E, rồi bend D lên E ở bar thứ hai.',
    },
  },
  check: [
    {
      question: 'Nốt kết nào đưa câu gọi A–C–D về root?',
      options: ['Kết ở D', 'Kết ở E', 'Kết ở A'],
      why: 'A là root. Kết ở A khiến câu đáp nghe như đã về tới nơi.',
    },
    {
      question: 'Bạn làm gì khi D ngân từ phách 4 qua phách 1 của bar kế tiếp?',
      options: ['Giữ nốt đang ngân và đếm phách mới', 'Gảy lại D ở phách 1', 'Ngắt D ở vạch bar'],
      why: 'Một lần gảy có thể ngân qua cả hai phách. Tiếp tục đếm khi nốt ngân qua vạch bar.',
    },
    {
      question: 'Câu gọi đầu tiên vang ở bar 1–2. Bạn đáp vào lúc nào?',
      options: ['Bar 2–3', 'Bar 3–4', 'Bar 5–6'],
      why: 'Hai bar sau câu gọi là lượt của bạn. Câu gọi kế tiếp bắt đầu ở bar 5.',
    },
  ],
  canDo: [
    'Tôi chơi được A–C–D từ đầu phách hoặc ở tiếng “và”, và giữ được D ngân qua vạch bar.',
    'Tôi vào đúng hai bar sau câu gọi, chừa chỗ cho câu gọi tiếp theo và đổi được nốt đáp ở vòng sau.',
  ],
};
