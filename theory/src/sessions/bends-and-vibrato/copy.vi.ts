import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Bend và vibrato',
  summary: 'Bend lên đúng cao độ của một nốt bấm, giữ nốt rồi thêm vibrato.',
  goal: 'Bend lên đúng một cung và trở về cao độ đích sau khi thêm một chút vibrato.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Hai phím trên cùng một dây cách nhau một cung.',
    'Trong A minor pentatonic (A–C–D–E–G), D là bậc 4 (dây 3, phím 7) và E là bậc 5 (dây 3, phím 9).',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Ngân nga nốt đầu tiên, rồi nghe nốt thứ hai bắt đầu thấp hơn và bend lên. Lúc nó dừng lại, cao độ thấp hơn nốt bạn ngân (non), khớp với nó (đúng cao độ), hay vượt quá (già)?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Trên dây 3, gảy E ở phím 9. Sau đó đặt ngón áp út vào D ở phím 7, đặt thêm ngón trỏ và ngón giữa ở phím 5 và 6 ngay phía sau trên cùng dây để trợ lực. Gảy D rồi đẩy dây lên phía dây 4 cho tới khi cao độ khớp với E.',
        'Giữ cú bend rồi so với E ở phím 9: thấp hơn là non, vượt quá là già. Ba cú bend một cung trên sơ đồ đều có nốt đích cao hơn hai phím; còn curl ♭3 chỉ đẩy nhẹ hướng về bậc 3, không cần chạm đích cố định.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Bấm Phát trên backing shuffle giọng A ở 72 BPM (kéo Tempo chậm lại nếu thấy vội). Ở bar 1 trên A7, gảy E ở phím 9 dây 3 vào phách 1. Vào phách 2, gảy D ở phím 7 dây 3, bend lên E rồi giữ qua phách 3 và 4. Lặp lại ở bar 2 và các bar A7 khác.',
        'Khi đã bend trúng E hai bar liên tiếp, hãy thêm vibrato trong phách 3 và 4: nới lực đẩy nhẹ rồi đẩy lại lên E theo nhịp đều, sau đó giữ ổn định lại ở E. Khi giọng A đã quen tay, thử đổi sang G hoặc E để tập cùng cú bend 4 → 5 ở vị trí phím khác.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Đặt mục tiêu đúng 7 hoặc 8 câu ngay lần thử đầu tiên trong lượt nghe. Sau đó tự kiểm trên đàn: trên dây 3, gảy E ở phím 9, bend D ở phím 7 lên cho khớp rồi giữ hai phách.',
        'Nghe xem cao độ có bị trôi trong lúc giữ không. Thêm vibrato nhẹ và đều, giữ nốt ổn định trở lại, rồi gảy lại E ở phím 9 để kiểm xem bạn dừng có đúng không.',
      ],
    },
  },
  blocks: {
    pitch: {
      intro:
        'Dùng Nghe mẫu trước để so Non, Đúng cao độ và Già rồi hãy bấm Bắt đầu. Ở mỗi câu, nốt đầu là nốt đích; hãy nghe phần ngân ở cuối cú bend.',
      ask: 'Cú bend dừng ở đâu so với nốt đích?',
      answers: { flat: 'Non', inTune: 'Đúng cao độ', sharp: 'Già' },
      right: 'Chính xác: {answer} (cú bend {detail}).',
      wrong:
        'Đáp án là {answer} (cú bend {detail}). Lượt phát lại cho bạn nghe nốt đích, rồi cú bend đúng cao độ.',
    },
    bends: {
      intro:
        'Mục 4 → 5 đã được chọn sẵn. Bấm Nốt đích, rồi bend và nhìn đường cao độ đi lên tới vạch đứt nét. Thử tiếp ♭7 → 1 và ♭3 → 4, rồi chọn curl ♭3 để nghe cú đẩy nhẹ hơn.',
    },
    backing: {
      intro:
        'Nhìn bar đang sáng để canh A7 ở đầu vòng. Bấm Dừng mỗi khi bạn cần gảy lại E ở phím 9 dây 3 để kiểm tra cao độ đích.',
    },
    match: {
      intro:
        'Bấm Bắt đầu cho lượt mới gồm 8 câu (thử bỏ qua Nghe mẫu trước nếu bạn đã tự tin). Giữ nốt đích trong tai và nghe cao độ lúc cú bend dừng lại.',
      ask: 'Cú bend dừng ở đâu so với nốt đích?',
      answers: { flat: 'Non', inTune: 'Đúng cao độ', sharp: 'Già' },
      right: 'Chính xác: {answer} (cú bend {detail}).',
      wrong:
        'Đáp án là {answer} (cú bend {detail}). Lượt phát lại cho bạn nghe nốt đích, rồi cú bend đúng cao độ.',
    },
  },
  check: [
    {
      question: 'Bend một cung từ phím 7 dây 3 thì nốt đích nằm ở phím nào?',
      options: ['Phím 8 dây 3', 'Phím 9 dây 3', 'Phím 7 dây 2'],
      why: 'Một cung bằng hai phím (hai nửa cung) trên cùng một dây, nên nốt đích là phím 9.',
    },
    {
      question: 'Cú bend đi lên rồi dừng thấp hơn nốt E đích. Bạn nghe thấy gì?',
      options: ['Non', 'Đúng cao độ', 'Già'],
      why: 'Non nghĩa là cao độ dừng thấp hơn nốt đích.',
    },
    {
      question:
        'Sau khi thêm vibrato vào nốt bend lên E, bạn cần nghe cao độ nào khi nốt ổn định lại?',
      options: ['Nốt D đã bấm', 'Một nốt cao hơn E', 'Đúng nốt E đã dùng để so'],
      why: 'Thay đổi cao độ nhẹ và đều, rồi trở về đúng nốt E.',
    },
  ],
  canDo: [
    'Tôi nghe ra cú bend non, đúng cao độ hay già so với nốt đích.',
    'Tôi bend được D (phím 7) lên E (phím 9) trên dây 3, giữ hai phách, thêm vibrato nhẹ rồi trở về đúng E.',
  ],
};
