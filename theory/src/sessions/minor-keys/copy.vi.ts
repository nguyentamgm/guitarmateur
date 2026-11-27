import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Các bài hát ở giọng thứ',
  summary: 'Khám phá giọng thứ, hiểu cách mỗi giọng trưởng chia sẻ hợp âm với một relative minor (giọng song song), và chơi sức hút V–i đầy kịch tính.',
  goal: 'Sau buổi học này bạn có thể phân biệt giọng trưởng và giọng thứ bằng tai, chơi các vòng hợp âm ở giọng A minor, và hiểu về relative minor.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm thứ nghe trầm và lắng đọng hơn hợp âm trưởng.',
    'Hợp âm vi trong C major là Am, dùng chung các nốt của scale C major.',
    'Hợp âm đổi ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một đoạn nhạc có thể mang cảm giác tươi sáng, mở rộng (giọng trưởng) hoặc trầm lắng, kịch tính hơn (giọng thứ).',
        'Màu sắc này do hợp âm nào được bản nhạc chọn làm điểm nghỉ quyết định.',
        'Hãy nghe bốn hợp âm. Bạn có nhận ra vòng hợp âm này đang nghỉ lại ở giọng trưởng hay giọng thứ không?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'C major và A minor ở dạng tự nhiên dùng chung đúng bảy nốt: A, B, C, D, E, F, G. A minor được gọi là relative minor (giọng song song) của C major.',
        'Nếu coi C là nhà (I), âm nhạc nghe tươi sáng. Nếu coi A là nhà (i), âm nhạc chuyển sang màu trầm lắng và sâu sắc hơn.',
        'Lúc nào ta nâng bậc 7? Trong dạng tự nhiên, hợp âm bậc 5 là hợp âm thứ (v, tức Em trong A minor). Khi muốn kéo dứt khoát về A (i) ở cuối câu—như vòng 1 bên dưới—ta nâng nốt bậc 7 lên nửa cung (G lên G♯). G♯ là bậc 3 của hợp âm E trưởng và chỉ cách A nửa cung, biến v (Em) thành V trưởng (E) hoặc dominant 7 (E7).',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Trên đàn của bạn, hãy hát G → A rồi G♯ → A. Chơi Em → Am, sau đó E → Am: nghe G♯ (bậc 3 của E) kéo nửa cung về A.',
        'Làm quen với ba hợp âm của vòng 1 ở A minor: Am (i), Dm (iv) và E (V). Trong i–iv–V–i, hãy cảm nhận E kéo về lại Am.',
        'Trong vòng lặp thứ hai (i–VI–VII–i, dùng dạng tự nhiên), vòng đi qua F và G trước khi về lại Am. Lưu ý: F không có open shape nên được bấm dạng hợp âm chặn ở phím 1.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bốn bar ở giọng thứ (A minor hoặc E minor), với bar 1 luôn bắt đầu bằng hợp âm i.',
        'Lắng nghe vị trí xuất hiện của các hợp âm iv, V, VI và VII, rồi điền vào các bar còn thiếu.',
        'Hãy nhắm tới mục tiêu làm đúng ba vòng liên tiếp.',
      ],
    },
  },
  blocks: {
    mode: {
      intro: 'Mỗi giọng có một màu sắc riêng: giọng trưởng sáng và mở, còn giọng thứ trầm và lắng đọng. Hãy nghe bốn hợp âm.',
      ask: 'Vòng hợp âm này ở giọng trưởng hay giọng thứ?',
      answers: {
        major: 'Trưởng',
        minor: 'Thứ',
      },
      right: 'Đúng: {answer}. Hợp âm về nhà là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Hãy nghe giọng còn lại trên cùng nốt root, rồi nghe lại câu hỏi.',
    },
    relative: {
      intro: 'C major và A minor dùng chung các nốt và hợp âm. Sự khác biệt nằm ở việc hợp âm nào là nhà.',
    },
    shapes: {
      intro: 'Ba hợp âm cơ bản của giọng A minor: Am (i), Dm (iv) và E (V). Bấm vào hợp âm bất kỳ để nghe thử.',
    },
    loopA: {
      intro: 'Chơi i–iv–V–i ở 80 BPM. Lắng nghe cách hợp âm trưởng V (E) kéo dứt khoát về Am (i).',
    },
    loopB: {
      intro: 'Vòng i–VI–VII–i rất được yêu thích trong nhạc rock và pop. F được bấm dạng hợp âm chặn ở phím 1.',
    },
    fill: {
      intro: 'Bốn bar ở giọng thứ, bar 1 luôn là i. Lắng nghe, chọn hợp âm cho mỗi bar, rồi kiểm tra.',
      ask: 'Chọn hợp âm cho mỗi bar',
      allRight: 'Cả bốn bar đều đúng!',
      someWrong: 'Một số bar chưa đúng. Bấm Nghe lại để so sánh.',
    },
  },
  check: [
    {
      question: 'C major và A minor là relative keys (giọng song song) vì chúng…',
      options: ['dùng chung đúng bảy nốt.', 'có cùng một nốt root.', 'đều là giọng trưởng.'],
      why: 'A minor dùng cùng các nốt với C major, nhưng coi nốt A là nhà (i) thay vì nốt C (I).',
    },
    {
      question: 'Trong giọng thứ, vì sao hợp âm V lại được chơi là hợp âm trưởng (hoặc dominant 7) thay vì hợp âm thứ?',
      options: ['Để tạo sức kéo mạnh hơn về hợp âm i.', 'Giọng thứ bị cấm dùng hợp âm thứ.', 'Vì hợp âm thứ mở quá khó bấm.'],
      why: 'Nâng bậc 7 lên nửa cung tạo ra nốt dẫn kéo căng thẳng trực tiếp vào hợp âm i.',
    },
    {
      question: 'Trong giọng A minor, ba hợp âm i, iv và V lần lượt là…',
      options: ['Am, Dm, E', 'Am, C, D', 'A, D, E'],
      why: 'Bậc 1 là Am (i), bậc 4 là Dm (iv), và bậc 5 có nốt dẫn được nâng lên là E trưởng (V).',
    },
  ],
  canDo: [
    'Tôi có thể phân biệt giọng trưởng và giọng thứ bằng tai.',
    'Tôi có thể chơi i–iv–V–i và i–VI–VII–i ở giọng A minor.',
    'Tôi có thể giải thích vì sao relative minor dùng chung hợp âm với giọng trưởng.',
  ],
};
