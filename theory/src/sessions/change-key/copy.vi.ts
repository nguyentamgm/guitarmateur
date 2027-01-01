import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Đổi giọng',
  summary:
    'Chuyển bài hát sang các giọng khác: giữ nguyên số La Mã và bắt đầu từ root mới, hoặc dùng capo để nâng cao độ các open chord.',
  goal: 'Sau buổi học này bạn có thể chuyển một bài hát I–IV–V sang giọng G, D và A, và dùng capo để chơi ở các giọng khác.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'I, IV và V cùng vai trò của từng hợp âm: I nghe như về nhà, V kéo về nhà, IV đi xa.',
    'Trong giọng G, các hợp âm đó là G, C và D.',
    'Bạn đã tự tìm được hợp âm cho hai bài hát bằng các hợp âm này.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Đôi khi một bài hát quá cao hoặc quá thấp với người hát, nên người chơi guitar chuyển cả vòng hợp âm sang giọng khác.',
        'Bên dưới là cùng một vòng bốn bar ở hai giọng: G và D.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Để đổi giọng (transpose), hãy giữ nguyên các số La Mã và bắt đầu từ một root mới.',
        'Bạn đã có thể chơi giọng G, D và A bằng open chord. Với hàng giọng C, lúc này chỉ cần bấm nghe và đọc tên hợp âm: giọng C cần hợp âm F là hợp âm chặn (dạy ở buổi 14), nên bạn chưa cần tự bấm.',
        'Cách khác là dùng capo—chiếc kẹp ngang qua một phím đàn. Capo nâng mọi open chord lên một nửa cung cho mỗi phím, giúp bạn giữ nguyên các shape quen thuộc mà vẫn đổi sang giọng cao hơn.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Để chơi I–IV–V ở giọng G, D và A không cần capo, bạn chỉ cần thêm một open chord mới là A. Bạn đã biết G, C, D và từng gặp E ở buổi 1.',
        'Tập shape A trước, kiểm tra để A, D và E kêu rõ tiếng, rồi quạt cùng một vòng bốn bar ở cả ba giọng.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ở buổi 8 bạn đã tìm hợp âm cho Twinkle Twinkle Little Star ở giọng G. Bây giờ hãy chuyển cùng giai điệu 12 bar đó sang giọng D và giọng A.',
        'Vì các số La Mã không đổi khi chuyển giọng, hãy điền các ô dựa vào mẫu I, IV và V bạn nhớ thay vì bấm thử mò từng hợp âm.',
      ],
    },
  },
  blocks: {
    same: {
      intro:
        'Bấm Phát ở hàng Giọng G và nghe hết bốn bar, rồi bấm Phát ở hàng Giọng D. Nghe xem cả hai hàng di chuyển giống nhau ra sao, chỉ là bắt đầu ở cao độ cao hơn.',
      caption:
        'Tên hợp âm đã đổi (G–C–D–G thành D–G–A–D), nhưng các số La Mã I–IV–V–I và cảm giác kéo về I vẫn giữ nguyên.',
    },
    table: {
      intro:
        'Bấm Phát ở từng hàng để nghe I–IV–V–I ở giọng G, D, A và C. Sau đó xem bảng capo bên dưới để biết các shape của giọng G vang ra giọng nào khi kẹp từ phím 1 đến phím 5.',
      caption:
        'Ví dụ: kẹp capo ở phím 2, các shape của giọng G (G, C, D) vang cao hơn hai nửa cung—thành giọng A (A, D, E). Kẹp capo ở phím 5 thì cùng các shape đó vang ra giọng C mà không cần bấm F.',
    },
    shapes: {
      intro:
        'Bấm Quạt trên từng thẻ để nghe I, IV và V của giọng A trưởng. Với hợp âm A, không gảy dây 6 (×), để buông dây 5 làm root (1) và bấm phím 2 trên dây 4, 3 và 2; quạt chậm từng hợp âm đến khi mọi dây đều vang rõ.',
    },
    keys: {
      intro:
        'Bấm Phát, chờ một bar đếm vào 1 2 3 4 rồi quạt I–IV–V–I theo kiểu D-D-D-DU (giảm Tempo nếu 80 BPM hơi nhanh). Chơi sạch hai vòng liên tiếp ở giọng G, rồi đổi nút Giọng sang D (D–G–A–D) và A (A–D–E–A).',
    },
    moved: {
      intro:
        'Bắt đầu ở giọng D: bấm Nghe giai điệu nếu cần gợi nhớ, chọn các nút hợp âm để điền hết 24 ô, rồi bấm Phát và Kiểm tra. Khi mọi ô đều đúng, đổi nút Giọng sang A—các số La Mã giữ nguyên và tự đổi thành A, D và E—bấm Phát rồi quạt theo trên đàn ở cả giọng D và A.',
      ask: 'Chọn hợp âm cho từng ô',
      result: '{right} / {total} ô đúng.',
      allRight: 'Đúng hết: cùng các số La Mã đó dùng được cho cả giọng D và giọng A.',
    },
  },
  check: [
    {
      question: 'Khi một bài hát đổi giọng, điều gì giữ nguyên?',
      options: ['Các số La Mã', 'Tên các hợp âm', 'Vị trí bấm trên cần đàn'],
      why: 'Quan hệ giữa các hợp âm (I, IV, V) không đổi; chỉ có root và tên hợp âm thay đổi.',
    },
    {
      question: 'Bộ ba I–IV–V trong giọng A là…',
      options: ['A, D, E', 'G, C, D', 'D, G, A'],
      why: 'Trong giọng A trưởng, bậc 1 là A, bậc 4 là D và bậc 5 là E.',
    },
    {
      question: 'Bấm các shape của giọng G với capo ở phím 2 sẽ vang ra giọng…',
      options: ['A', 'B', 'A♭'],
      why: 'Capo ở phím 2 nâng cao độ lên hai nửa cung: G nâng lên hai nửa cung là A.',
    },
  ],
  canDo: [
    'Tôi có thể chơi sạch vòng I–IV–V–I ở các giọng G, D và A.',
    'Tôi đã chuyển Twinkle Twinkle Little Star sang giọng D và A bằng cùng các số La Mã.',
    'Tôi có thể giải thích kẹp capo ở phím 2 làm gì với các shape của giọng G.',
  ],
};
