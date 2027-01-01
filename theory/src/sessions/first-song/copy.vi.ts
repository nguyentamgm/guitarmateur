import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Bài hát đầu tiên bằng tai',
  summary:
    'Ghép hợp âm theo giai điệu: thử I, rồi V, rồi IV, dùng nốt ở phách mạnh như gợi ý để thử hợp âm.',
  goal: 'Sau buổi học này bạn có thể tìm hợp âm cho một giai điệu bằng tai với các hợp âm I, IV và V.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'I, IV, V là các hợp âm chính của một giọng trưởng (G, C, D trong giọng G).',
    'Hợp âm I nghe như về nhà, V kéo về nhà, và IV đi ra xa.',
    'Hợp âm thường đổi ở phách 1 hoặc phách 3 của bar.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Một số bài hát chỉ cần một hợp âm cho cả bài. Giai điệu Frère Jacques nằm trọn trên hợp âm I (G) từ đầu đến cuối.',
        'Mỗi bar bên dưới được chia thành hai ô hợp âm: phách 1 và phách 3. Hãy để ý rằng không có ô nào nghe chỏi với giai điệu.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Nốt giai điệu rơi vào phách mạnh (phách 1 hoặc phách 3) thường là nốt của hợp âm đang vang: bậc 1, 3 hoặc 5 của hợp âm đó.',
        'Trong giọng G: G (I) gồm G–B–D, C (IV) gồm C–E–G, và D (V) gồm D–F♯–A. Các chấm 1, 3, 5 trên từng thẻ bên dưới là bậc của hợp âm đếm từ root của chính hợp âm đó, không phải từ giọng: trong hợp âm C, nốt G là bậc 5 dù G là bậc 1 của giọng.',
        'Vì hai hợp âm có thể chung một nốt (G có trong cả G và C), một nốt đơn lẻ chỉ là gợi ý. Hãy thử I trước; nếu nghe chỏi, thử V rồi đến IV, và nghe tiếp hướng đi của câu nhạc.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Vòng hợp âm tám bar này trích từ một bài hát thiếu nhi quen thuộc: sáu bar I (G) và hai bar V (D, ở bar 3 và bar 7).',
        'Giữ tay quạt đều theo kiểu D-D-D-DU. Hạ Tempo trước nếu 80 BPM hơi nhanh.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Tự tìm hợp âm cho hai giai điệu bằng tai trong giọng G trưởng. Mỗi bar có hai ô: phách 1 và phách 3.',
        'Thử I trước; nếu nghe chỏi hoặc hai hợp âm cùng chứa nốt giai điệu đó, hãy thử V hoặc IV rồi nghe tiếp câu nhạc để chọn.',
        'Bấm vào một ô để chọn, bấm nút hợp âm để điền, rồi bấm Phát để nghe hợp âm bạn chọn cùng giai điệu trước khi bấm Kiểm tra. Nếu ô nào hiện dấu ✗, bấm lại vào ô đó để thử hợp âm khác hoặc bấm Mở đáp án để nghe bản mẫu.',
      ],
    },
  },
  blocks: {
    listenSong: {
      intro:
        'Cả 16 ô đã được đặt sẵn hợp âm I (G). Bấm Phát để nghe Frère Jacques cùng hợp âm I, hoặc Nghe giai điệu để nghe riêng giai điệu, rồi bấm Kiểm tra.',
      ask: 'Chọn hợp âm cho từng ô',
      result: '{right} / {total} ô đúng.',
      allRight: 'Mọi ô đều vừa vặn với hợp âm I!',
    },
    chords: {
      intro:
        'Bấm Quạt trên từng thẻ để nghe G (I), C (IV) và D (V). Chấm 1 nổi bật là root của hợp âm đó; bấm vào bất kỳ chấm nào để nghe riêng nốt đó.',
    },
    playMary: {
      intro:
        'Bấm Phát, chờ một bar đếm vào 1 2 3 4 rồi quạt theo kiểu D-D-D-DU ở 80 BPM. Nhắm chơi sạch hai vòng liên tiếp mà không bị vấp ở bar 3 và bar 7.',
    },
    challengeMary: {
      intro:
        'Bài 1 (8 bar): bấm Nghe giai điệu để nghe riêng giai điệu, điền I, IV hoặc V vào từng ô, nghe thử bằng Phát, rồi bấm Kiểm tra.',
      ask: 'Chọn hợp âm cho từng ô',
      result: '{right} / {total} ô đúng.',
      allRight: 'Đúng hết: Mary Had a Little Lamb chỉ dùng I và V.',
    },
    challengeTwinkle: {
      intro:
        'Bài 2 (12 bar): bài này dùng cả I, IV và V, và hầu hết các bar đều đổi hợp âm ở phách 3 (ô thứ hai). Bấm Nghe giai điệu trước, nghe thử lựa chọn của bạn bằng Phát, rồi bấm Kiểm tra.',
      ask: 'Chọn hợp âm cho từng ô',
      result: '{right} / {total} ô đúng.',
      allRight: 'Đúng hết: Twinkle Twinkle Little Star dùng I, IV và V.',
    },
  },
  check: [
    {
      question: 'Khi một nốt giai điệu rơi vào phách 1, nó thường là…',
      options: ['nốt của hợp âm đang vang.', 'bậc 7 của scale.', 'một nốt ngẫu nhiên bất kỳ.'],
      why: 'Các phách mạnh thường mang nốt của hợp âm (bậc 1, 3 hoặc 5 của hợp âm bên dưới), tạo gợi ý để thử—nếu hai hợp âm cùng có nốt đó, hãy nghe tiếp câu nhạc để chọn.',
    },
    {
      question: 'Khi tìm hợp âm bằng tai, bạn nên thử hợp âm nào đầu tiên?',
      options: ['IV', 'I', 'V'],
      why: 'Bắt đầu với I vì đó là hợp âm nghe như về nhà. Nếu nghe chỏi, hãy thử V rồi đến IV.',
    },
    {
      question: 'Trong giọng G, các nốt của hợp âm IV (C) là…',
      options: ['G, B, D', 'D, F♯, A', 'C, E, G'],
      why: 'Hợp âm IV xây dựng trên bậc 4 (C) là C trưởng, gồm các nốt C (root của hợp âm), E (bậc 3) và G (bậc 5).',
    },
  ],
  canDo: [
    'Tôi có thể nghe ra khi một giai điệu nằm trọn trên hợp âm I và nhận biết lúc hợp âm nghe chỏi với giai điệu.',
    'Tôi có thể quạt sạch vòng tám bar I–V theo kiểu D-D-D-DU đúng nhịp.',
    'Tôi có thể tự tìm hợp âm cho một bài hát đơn giản bằng tai với I, IV và V (thử I, rồi V, rồi IV).',
  ],
};
