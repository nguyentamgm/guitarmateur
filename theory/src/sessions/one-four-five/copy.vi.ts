import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'I, IV hay V?',
  summary: 'Phân biệt IV và V bằng tai, lắng nghe cách V kéo về I, và ghi lại vòng hợp âm bốn bar bằng tai.',
  goal: 'Sau buổi học này bạn có thể nghe được một hợp âm là I, IV hay V, và ghi lại một vòng hợp âm bốn bar bằng tai.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'I, IV, V là các hợp âm trên bậc 1, 4, 5 (G, C, D trong giọng G).',
    'Hợp âm I là nơi âm nhạc nghỉ ngơi (cảm giác "kết bài" của buổi học 3).',
    'Hợp âm đổi ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Mỗi hợp âm trong một giọng có một nhiệm vụ riêng. V kéo mạnh về I như dấu chấm hết câu; IV mở ra ấm áp rồi trở về dịu nhẹ như tiếng "A-men" cuối bài.',
        'Một mẹo nghe rất hiệu quả: I và IV chung chính nốt root của giọng (ở giọng G, cả G và C đều có nốt G), còn V không có nốt đó mà giữ nốt nằm sát dưới root một nửa cung nên muốn kéo mạnh về nhà.',
        'Để nghe rõ ở mọi giọng, hãy ngân theo nốt trầm nhất của hợp âm đầu tiên (I) rồi giữ nguyên nốt đó sang hợp âm ở giữa: nếu hòa êm thì là IV; nếu nghe chỏi và bị kéo mạnh về hợp âm cuối thì là V. Bạn có thể chỉnh Tốc độ quạt về Chậm để nghe tách từng dây, và đừng đoán theo cao hay thấp vì mỗi giọng có thế bấm khác nhau.',
        'Bắt đầu ở giọng G: dùng Nghe mẫu trước để so trực tiếp IV và V, rồi bấm Bắt đầu cho tám câu hỏi. Khi đã đúng từ 6/8 câu trở lên ở giọng G, hãy chuyển sang D, A, C hoặc Tất cả.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Hợp âm I là nhà, V kéo về nhà, và IV đi ra xa.',
        'Phân biệt root của cả giọng với root từng hợp âm: trong vòng G–C–D–G, mỗi hợp âm có root riêng (G, C, D), còn G vẫn là root của cả giọng.',
        'Vì các con số miêu tả những nhiệm vụ này, các con số giống nhau sẽ áp dụng được trong mọi giọng.',
        'Học một vòng hợp âm dưới dạng số La Mã giúp bạn có thể chuyển sang bất kỳ giọng nào: các con số vẫn giữ nguyên.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Hai vòng lặp để chơi sau một bar đếm vào. Trong vòng đầu tiên (I–IV–I–V), bar 4 (V) kéo bạn quay trở lại bar 1.',
        'Trong vòng thứ hai (I–V–IV–I), IV đi sau V và sức kéo dịu hơn. Hãy gảy dây 3 buông lấy nốt G rồi ngân đều xuyên suốt vòng (G–D–C–G) để nghe G vẫn là điểm nghỉ trong khi root từng hợp âm đổi.',
        'Quạt theo kiểu D-D-D-DU ở 80 BPM, đọc to từng số, rồi chuyển sang giọng D hoặc A để cảm nhận cùng những con số đó ở giọng mới.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bốn bar, và bar đầu tiên luôn là I.',
        'Lắng nghe vòng hợp âm, có thể hạ tempo chậm lại nếu cần, chọn một số bậc cho mỗi bar, bấm vào chip để nghe thử hợp âm đó, rồi kiểm tra.',
        'Hãy nhắm tới mục tiêu làm đúng ba vòng liên tiếp, sau đó thử sang giọng D và A.',
      ],
    },
  },
  blocks: {
    which: {
      intro: 'Bắt đầu ở giọng G, so sánh IV và V bằng Nghe mẫu trước, rồi bấm Bắt đầu. Lắng nghe ba hợp âm: I, hợp âm bí ẩn, rồi I. Dùng Nghe root bất cứ lúc nào bạn muốn neo lại nốt root.',
      ask: 'Hợp âm ở giữa là IV hay V?',
      answers: {
        IV: 'IV',
        V: 'V',
      },
      right: 'Đúng: {answer}. Các hợp âm là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    numbers: {
      intro: 'Chọn vòng I–IV–V–I, I–IV–I–V hoặc I–V–IV–I rồi đổi giọng: tên hợp âm đổi theo, nhưng các số La Mã vẫn giữ nguyên.',
    },
    a: {
      intro: 'Bar 4 (V) kéo bạn quay lại bar 1 (I). Chơi theo kiểu quạt D-D-D-DU ở 80 BPM ở giọng G, rồi thử sang D hoặc A.',
    },
    b: {
      intro: 'Ở đây IV đi sau V và sức kéo dịu hơn. Hãy đọc to các con số, hoặc ngân nốt dây 3 buông (G) xuyên suốt vòng.',
    },
    fill: {
      intro: 'Bốn bar, bar đầu tiên luôn là I. Lắng nghe, hạ tempo nếu cần, chọn số bậc cho mỗi bar rồi kiểm tra. Hướng tới ba vòng đúng liên tiếp.',
      ask: 'Chọn hợp âm cho mỗi bar',
      allRight: 'Cả bốn bar đều đúng.',
      someWrong: 'Một số bar chưa đúng. Bấm Nghe lại để so sánh.',
    },
  },
  check: [
    {
      question: 'Hợp âm nào kéo mạnh nhất về I?',
      options: ['V', 'IV', 'ii'],
      why: 'Hợp âm V tạo sức kéo mạnh nhất về nhà I: trong giọng G, D kéo thẳng về G.',
    },
    {
      question: 'Một vòng hợp âm kết thúc ở V: nghe có cảm giác…',
      options: ['đã kết bài.', 'chưa kết bài.', 'bị lệch tông.'],
      why: 'Vì V kéo mạnh về I, kết thúc ở V để lại cảm giác lơ lửng và chờ đợi được giải toả về I.',
    },
    {
      question: 'I–IV–V trong giọng D là…',
      options: ['D, G, A', 'D, E, A', 'G, C, D'],
      why: 'Trong giọng D major, bậc 1 là D (I), bậc 4 là G (IV), và bậc 5 là A (V).',
    },
  ],
  canDo: [
    'Tôi có thể phân biệt IV và V sau hợp âm I bằng tai.',
    'Tôi có thể điền đúng vòng hợp âm bốn bar gồm I, IV, V bằng tai.',
    'Tôi có thể chơi I–IV–I–V và I–V–IV–I ở giọng G, D và A.',
  ],
};
