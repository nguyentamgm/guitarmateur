import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Ba hợp âm thuộc về nhau',
  summary: 'Làm quen với ba hợp âm chính của một giọng, gọi chúng là I, IV, V và chơi vòng hợp âm đầu tiên ở giọng G.',
  goal: 'Sau buổi học này bạn có thể bấm G, C và D, và biết chúng là I, IV và V của giọng G.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Một bài hát ở giọng G nghỉ lại ở nốt G: nốt đó là root của nó.',
    'Một major scale có bảy nốt được đánh số từ 1 đến 7.',
    'Quạt trên mỗi phách và chuyển hợp âm ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một bài hát hiếm khi dùng nhiều hợp âm. Phần lớn bài hát đơn giản chỉ được dựng từ hai hoặc ba hợp âm.',
        'Hãy nghe bốn bar. Bạn có nhận ra có bao nhiêu hợp âm khác nhau được chơi không?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Các hợp âm trong một bài hát nghe ăn khớp vì chúng cùng được dựng từ bảy nốt của một major scale. Ở giọng G, bảy bậc đó là G (1), A (2), B (3), C (4), D (5), E (6) và F♯ (7).',
        'Để dựng một triad (hợp âm ba nốt) trên một bậc bất kỳ, ta bắt đầu từ nốt đó rồi chọn cách một nốt của scale—mỗi bước nhảy cách một nốt như vậy là một quãng 3. Trong giọng G, bậc 1 cho ra G–B–D (hợp âm G), bậc 4 cho ra C–E–G (C), và bậc 5 cho ra D–F♯–A (D).',
        'Vì khoảng cách giữa các bậc trong major scale không đều nhau (có chỗ hai nửa cung, có chỗ một nửa cung như B–C và F♯–G), nên quãng 3 đầu tiên sẽ dài 4 nửa cung (quãng 3 trưởng, tạo hợp âm trưởng như G, C, D) hoặc 3 nửa cung (quãng 3 thứ, tạo hợp âm thứ như Am ở bậc 2). Nhờ vậy, ở mọi giọng trưởng, bậc 1, 4 và 5 luôn cho ra hợp âm trưởng—ba hợp âm các bài hát dùng nhiều nhất.',
        'Người chơi đàn gọi các hợp âm này bằng số La Mã theo bậc trong giọng: chữ hoa cho hợp âm trưởng (I, IV, V) và chữ thường cho hợp âm thứ (ii, iii, vi). Ở giọng G: I = G, IV = C, V = D. Một chuỗi các hợp âm nối tiếp nhau là một vòng hợp âm.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Đây là ba shape cần học: G, C và D.',
        'Học G và C trước, sau đó đến D. Mẹo: tập chuyển từ G sang C thật chậm mà không cần quạt trước khi bật vòng lặp.',
        'Sau đó chơi vòng hợp âm I–IV–V–I ở 70 BPM cùng ứng dụng.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Vẫn vòng lặp đó, nhưng bảng chỉ hiện số La Mã.',
        'Hãy nói to số bậc thành tiếng khi bạn chuyển hợp âm: một, bốn, năm, một.',
      ],
    },
  },
  blocks: {
    count: {
      intro: 'Một bài hát hiếm khi dùng nhiều hợp âm. Hãy nghe bốn bar.',
      ask: 'Bạn nghe thấy bao nhiêu hợp âm khác nhau?',
      answers: { two: 'Hai', three: 'Ba' },
      right: 'Đúng: {answer}. Các hợp âm là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Hãy nghe lại bốn bar, được chơi chậm hơn.',
    },
    family: {
      intro: 'Bấm lần lượt ba nút I (G), IV (C) và V (D) bên dưới để nghe và thấy ba nốt cách một sáng lên trên hàng scale của giọng G. Tạm bỏ qua các hợp âm còn lại: buổi học 10 sẽ quay lại với chúng.',
    },
    shapes: {
      intro: 'Học G và C trước, sau đó đến D. Bấm vào hợp âm bất kỳ để nghe thử.',
    },
    loop: {
      intro: 'Chơi I–IV–V–I ở 70 BPM cùng ứng dụng. Chuyển hợp âm ở phách 1 của mỗi bar.',
    },
    numbers: {
      intro: 'Vẫn vòng lặp đó ở 80 BPM, nhưng bảng chỉ hiện số bậc. Hãy đọc to từng số khi bạn chuyển hợp âm.',
    },
  },
  check: [
    {
      question: 'Trong giọng G, hợp âm IV là…',
      options: ['D', 'C', 'Am'],
      why: 'Đếm lên bốn bậc của scale G major (G, A, B, C) cho ra C: hợp âm IV của giọng G.',
    },
    {
      question: 'Số La Mã gọi tên một hợp âm theo…',
      options: ['vị trí của nó trong giọng.', 'số dây đàn mà nó sử dụng.', 'tempo tính theo BPM.'],
      why: 'Số La Mã cho biết hợp âm được dựng trên bậc mấy của giọng: I là bậc 1, IV là bậc 4, và V là bậc 5.',
    },
    {
      question: 'Trong một giọng trưởng, ba hợp âm nào là hợp âm trưởng?',
      options: ['ii, iii, vi', 'I, ii, iii', 'I, IV, V'],
      why: 'Trong mọi giọng trưởng, các hợp âm trên bậc 1, 4 và 5 (I, IV và V) luôn là hợp âm trưởng.',
    },
  ],
  canDo: [
    'Tôi có thể bấm G, C và D.',
    'Tôi có thể chơi I–IV–V–I ở giọng G mà không bị ngắt quãng.',
    'Tôi có thể gọi tên G, C, D là I, IV, V.',
  ],
};
