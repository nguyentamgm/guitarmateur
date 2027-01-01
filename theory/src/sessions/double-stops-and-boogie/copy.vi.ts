import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Double stop và boogie',
  summary:
    'Nghe tiếng của hai dây vang cùng lúc rồi chen một double stop ngắn vào vòng shuffle 12 bar.',
  goal: 'Giữ nhịp suốt vòng boogie 12 bar và đáp một câu double stop ngắn trước khi vòng bắt đầu lại.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    '12-bar blues giọng A dùng ba hợp âm A7, D7 và E7.',
    'Hai nốt cách một quãng 8 có cùng tên và khác cao độ.',
    'Đặt nhẹ cạnh bàn tay gảy sát bridge sẽ tạo tiếng chug ngắn có palm mute.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Mỗi ví dụ đều đi lên cùng bốn nốt trong box ở bè thấp (bậc 1–♭3–4–5, ở giọng A là A–C–D–E). Ngân nga bè thấp đó và nghe xem bạn nghe từng nốt đơn, thêm một nốt cao hơn quãng 4, hay cùng tên nốt vang thêm ở quãng 8 trên.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Double stop là hai nốt vang cùng lúc. Bấm hai dây kề nhau ở cùng một phím cho quãng 4 đúng (5 nửa cung) trên mọi cặp dây, trừ dây 3 và dây 2: G–B shift làm khoảng cách thu hẹp thành quãng 3 trưởng (4 nửa cung).',
        'Thử dây 2 và dây 1 ở phím 5 trên đàn: đặt phẳng ngón trỏ chặn cả hai dây (hoặc chồng hai ngón), gảy riêng từng dây cho cả hai kêu rõ rồi cho E và A vang cùng lúc. Giữ nguyên thế tay đó khi slide từ phím 3 lên phím 5 chỉ trong một nhát gảy.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Với A7, cho dây 5 buông (A) vang cùng dây 4 ở các phím 2–4–5–4 (ngón trỏ phím 2, áp út phím 4, út phím 5). Đổi phím theo từng phách—phách 1 phím 2, phách 2 phím 4, phách 3 phím 5, phách 4 phím 4—mỗi cặp gảy hai lần theo kiểu shuffle dài–ngắn (1 và 2 và 3 và 4 và). Hát bè trên E–F♯–G–F♯ (5–6–♭7–6) trong khi dây A buông giữ nguyên.',
        'Dùng cùng dãy phím 2–4–5–4 trên dây 4 buông + dây 3 cho D7, và dây 6 buông (E trầm) + dây 5 cho E7. Khi tay bấm đã quen độ giãn, thêm palm mute nhẹ gần bridge.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Chơi boogie theo backing giọng A và đếm từng nhóm bốn bar. Ở bar 11, chơi boogie hết phách 3 (phím 2, 4 và 5). Vào phách 4, gảy dây 2 và dây 1 cùng lúc ở phím 3 rồi slide cả cặp lên phím 5, tới nơi vào phách 1 của bar 12.',
        'Để E và A ngân qua phách 2 của bar 12, rồi để trống phách 3 và 4 để đưa tay về thế boogie dây A buông. Vào lại boogie ở phách 1 khi vòng kế tiếp bắt đầu.',
      ],
    },
  },
  blocks: {
    texture: {
      intro:
        'Giữ Giọng ở A và bấm thử cả ba nút Nghe mẫu trước để so tiếng trước khi bấm Bắt đầu. Dùng Nghe lại bất cứ lúc nào, hoặc bấm Nghe so sánh sau khi sai để nghe cùng câu ở tốc độ chậm hơn. Đặt mục tiêu đúng 6 hoặc 7/8 câu ngay lần đầu ở giọng A, rồi thử E, G hoặc Tất cả.',
      ask: 'Có mấy nốt vang cùng lúc và chúng cách nhau bao xa?',
      answers: { single: 'Nốt đơn', doubleStop: 'Double stop quãng 4', octave: 'Quãng 8' },
      right: 'Đúng. {answer}.',
      wrong: 'Bạn vừa nghe {answer}. Nghe lại cùng câu ở tốc độ chậm hơn.',
    },
    shapes: {
      intro:
        'Chọn 4 rồi bấm phím 5 dây 2 (2/5 → 1/5, lệch 0 phím: E và A ở cùng phím). Tiếp theo, bấm phím 0 (dây buông) trên dây 3: quãng 4 bị dời sang dây 2 phím 1 (+1, G và C) do G–B shift. Đổi Quãng sang 3 để thấy lý do—hai dây buông 3 và 2 ở cùng phím (G và B) tạo quãng 3 trưởng (4 nửa cung). Bấm Nghe shape để nghe từng cặp.',
    },
    pair: {
      intro:
        'Giữ Box ở 1 và chọn Cặp 2–1 · 5. Bấm Phát để nghe E và A cùng vang, rồi bấm Slide vào để nghe cặp dây đi từ phím 3 lên phím 5 và tập giống vậy trên đàn. Bấm thử 3–2 · 5 một lần để nghe quãng 3 trưởng qua cặp G–B (C + E) ngay trong box 1.',
    },
    boogie: {
      intro:
        'Giữ Giọng ở A, tắt Quick change và Turnaround, hạ Tempo nếu 96 BPM hơi nhanh rồi bấm Phát. Sơ đồ cần đàn vẽ shape di động (A ở dây 6 phím 5, D ở dây 5 phím 5, E ở dây 5 phím 7) trong khi bạn chơi kiểu dây buông dễ bấm hơn—nhìn lưới 12 bar để đổi hợp âm và xem nốt phía trên đi 5–6–♭7–6 theo phách 1–4. Tắt Palm mute một lần để nghe rõ bè trên ngân ra rồi bật lại, và chơi gọn một vòng 12 bar đúng nhịp.',
    },
    backing: {
      intro:
        'Giữ Giọng ở A (hạ Tempo nếu 88 BPM hơi nhanh) rồi bấm Phát. Nhìn hàng cuối của lưới bar để canh bar 11 và 12, và xem sơ đồ box bên dưới để nhớ phím 5 trên dây 2 và dây 1. Đặt mục tiêu chơi gọn hai vòng 12 bar ở A trước khi đổi sang E hoặc G, nơi box sẽ dời theo root mới.',
    },
    octaves: {
      intro:
        'Phần tập thêm sau thử thách boogie. Đổi Cặp dây từ 5/3 sang 6/4 rồi bấm Phát để nghe giai điệu quãng 8 (phím 5–8–10–12–10–8–5 trên dây 6). Trên đàn, bấm dây 6 phím 5 (A) bằng ngón trỏ và dây 4 phím 7 (A quãng 8) bằng ngón áp út hoặc út. Để mặt dưới ngón trỏ chạm nhẹ dây 5 (×)—gảy riêng dây 5 trước để chắc nó bị câm, rồi quạt qua dây 6–5–4 sao cho chỉ hai nốt A vang lên.',
    },
  },
  check: [
    {
      question: 'Thế nào là một double stop?',
      options: ['Hai lần gảy trên một nốt', 'Hai nốt nối tiếp nhau', 'Hai nốt vang cùng lúc'],
      why: 'Ở phím 5 trên dây 2 và dây 1, E và A vang cùng nhau.',
    },
    {
      question: 'Bè trên đi theo các bậc nào trong boogie?',
      options: ['5–6–♭7–6', '1–♭3–4–5', '1–5–1–5'],
      why: 'Bè trầm giữ root của hợp âm trong khi ngón chơi bè trên đi theo 5–6–♭7–6 (E–F♯–G–F♯ ở phím 2–4–5–4 trên A7).',
    },
    {
      question: 'Sau câu đáp double stop, bạn vào lại boogie lúc nào?',
      options: ['Phách 2 của bar 12', 'Phách 1 của vòng kế tiếp', 'Bar 5 của vòng kế tiếp'],
      why: 'Để trống phách 3 và 4 của bar 12 sau cú slide rồi bắt đầu vòng mới cùng backing.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được nốt đơn, double stop quãng 4 và quãng 8.',
    'Tôi giữ được dây bass buông đều nhịp, vừa chơi vừa hát được bè trên 5–6–♭7–6 suốt vòng boogie 12 bar giọng A.',
    'Tôi slide được double stop phím 5 trên dây 2 và dây 1 qua bar 11–12 rồi vào lại boogie đúng phách 1 của vòng sau.',
  ],
};
