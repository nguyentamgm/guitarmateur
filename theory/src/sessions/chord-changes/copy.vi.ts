import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Khi nào hợp âm thay đổi?',
  summary: 'Lắng nghe thời điểm đổi hợp âm, học kiểu quạt có lượt lên và chơi mượt qua các lần chuyển hợp âm.',
  goal: 'Sau buổi học này bạn có thể nghe được thời điểm đổi hợp âm, và quạt D-D-D-DU đều tay qua các lần đổi hợp âm.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Phách được nhóm thành các bar: đếm 1, 2, 3, 4.',
    'G, C và D là I, IV và V trong giọng G.',
    'Hợp âm thường đổi ở phách 1.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Trước khi gọi tên hợp âm, tai bạn cần nhận ra khi nào có sự đổi hợp âm.',
        'Nghe hết một bar đếm vào, rồi để bar 1 ngân mà không bấm. Hãy bấm nút (hoặc nhấn phím Space) mỗi khi bạn nghe thấy đổi hợp âm.',
        'Ở vòng này, mỗi hợp âm kéo dài hai hoặc ba bar. Khi xong vòng, hãy bấm Nghe lại và nhìn theo các bar đã mở đáp án để kiểm tra những chỗ bạn bỏ lỡ.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Trong các vòng này, hợp âm đổi ở phách 1 và kéo dài một, hai hoặc ba bar (một số bài hát cũng đổi ở phách 3).',
        'Trong nhịp 4/4, một phách chia đều thành hai nốt móc đơn: đếm "1 và 2 và 3 và 4 và". Tay bạn vung xuống (↓) ở các số và vung lên (↑) ở các tiếng "và", như con lắc đồng hồ, ngay cả khi không chạm dây.',
        'Đặt mẫu D-D-D-DU dưới tám vị trí đó: đánh xuống (↓) ở 1, 2, 3, 4 và đánh lên (↑) chỉ ở "và" cuối. Mỗi dấu gạch (-) ứng với mũi tên mờ ở lưới bên dưới—gọi là ghost strum, tức lượt tay đi qua mà không chạm dây, không phải dấu lặng vì dây vẫn đang ngân.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Xem nhanh lại ba shape G, C và D, rồi tập giữ nhịp con lắc với mẫu D-D-D-DU trên riêng hợp âm G trước khi ghép chuyển hợp âm.',
        'Nhìn theo dải tám ô bên dưới các bar: xuống ở 1, 2, 3, 4 và lên ở "và" cuối sau một bar đếm vào.',
        'Khi chuyển từ bar 2 sang bar 3, đừng dừng tay quạt—hãy nhấc ngón tay bấm sớm một chút ngay ở lượt quạt lên cuối (để pick lướt nhẹ qua dây buông) để hợp âm mới rơi gọn vào đúng phách 1.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Thử tai trước: bây giờ hợp âm có thể kéo dài một bar hoặc hai bar ở 90 BPM. Hãy thử đổi thêm sang giọng D và A.',
        'Sau đó thử tay trên đàn: quạt D-D-D-DU qua vòng I–IV–V–I với mỗi bar đổi một hợp âm ở 80 BPM.',
      ],
    },
  },
  blocks: {
    slow: {
      intro: 'Chờ hết bar đếm vào và bar 1, rồi chỉ bấm (hoặc nhấn Space) khi nghe thấy đổi hợp âm. Mỗi hợp âm kéo dài hai hoặc ba bar. Xong vòng, bấm Nghe lại để đối chiếu chỗ bỏ lỡ hoặc bấm thừa (+).',
      ask: 'Bấm khi đổi hợp âm',
      result: 'Bạn đã bắt đúng {caught} / {total} lần đổi hợp âm. Số lần bấm thừa: {extra}.',
    },
    strum: {
      intro: 'Lưới mở sẵn mẫu D – D – D – D U: mũi tên đậm là chạm dây, mũi tên mờ là ghost strum (-). Nghe chậm mẫu này trước, rồi bấm vào từng ô để thử mẫu khác.',
    },
    shapes: {
      intro: 'Nhắc nhanh ba shape G (I), C (IV) và D (V). Bấm vào từng thẻ để nghe thử trước khi quạt.',
    },
    warmup: {
      intro: 'Khởi động trên riêng hợp âm G ở 65 BPM. Đếm to "1 và 2 và 3 và 4 và" để tay quạt đều như con lắc trước khi ghép chuyển hợp âm.',
    },
    pattern: {
      intro: 'Hai bar mỗi hợp âm ở giọng G, 70 BPM. Nhấc tay bấm sớm một chút ở lượt quạt lên cuối mỗi hợp âm để hợp âm tiếp theo rơi đúng phách 1.',
    },
    fast: {
      intro: 'Bây giờ hợp âm kéo dài một hoặc hai bar. Bắt kịp mọi lần đổi hợp âm; chỗ bấm thừa sẽ được đánh dấu + trên lưới. Có thể hạ tempo nếu cần, hoặc thử sang giọng D và A.',
      ask: 'Bấm khi đổi hợp âm',
      result: 'Bạn đã bắt đúng {caught} / {total} lần đổi hợp âm. Số lần bấm thừa: {extra}.',
    },
    fastStrum: {
      intro: 'Thử thách trên đàn: mỗi bar một hợp âm (I–IV–V–I) với mẫu D-D-D-DU ở 80 BPM. Giữ tay quạt không ngừng ở lượt lên cuối mỗi bar.',
    },
  },
  check: [
    {
      question: 'Trong mẫu D-D-D-DU, điều gì xảy ra ở mỗi dấu gạch (-)?',
      options: [
        'Tay dừng lại và chạm vào dây để tắt tiếng như dấu lặng.',
        'Tay vung lên không chạm dây, còn hợp âm vẫn tiếp tục ngân.',
        'Tay quạt xuống thật nhẹ qua các dây dày nhất.',
      ],
      why: 'Dấu gạch (-) là ghost strum, không phải dấu lặng: tay vẫn vung lên như con lắc trong khi dây đàn tiếp tục ngân.',
    },
    {
      question: 'Khi đổi hợp âm ngay sau lượt quạt lên cuối bar, tay quạt…',
      options: [
        'vẫn vung đều như con lắc trong lúc tay bấm chuyển sang hợp âm mới.',
        'dừng hẳn ở phách 4 để chờ ngón tay bấm đặt xong.',
        'ngừng lại ở đầu mỗi bar rồi mới quạt tiếp từ phách 2.',
      ],
      why: 'Giữ tay quạt đi đều giúp mạch nhịp không bị đứt; nhấc tay bấm sớm một chút ở lượt quạt lên cuối giúp hợp âm mới rơi gọn vào phách 1.',
    },
    {
      question: 'Để tìm hợp âm của một bài hát bằng tai, trước tiên hãy lắng nghe…',
      options: ['nốt cao nhất của giai điệu.', 'tên chính xác của hợp âm ngay lập tức.', 'thời điểm từng hợp âm thay đổi.'],
      why: 'Trước khi gọi tên hợp âm, tai bạn trước hết phải nhận ra đúng thời điểm hòa âm chuyển sang hợp âm mới.',
    },
  ],
  canDo: [
    'Tôi có thể bấm đúng mọi lần đổi hợp âm trong một vòng tám bar bằng tai.',
    'Tôi có thể giữ đều mẫu D-D-D-DU khi đổi hợp âm mỗi bar.',
  ],
};
