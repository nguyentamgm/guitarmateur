import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Hợp âm 7 hút về nhà',
  summary: 'Làm quen với hợp âm dominant 7: thêm nốt ♭7 để tạo sức hút mạnh mẽ kéo về hợp âm I.',
  goal: 'Sau buổi học này bạn có thể nghe ra hợp âm 7, chơi D7, A7 và E7, và dùng V7 để dẫn về I.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm V kéo về I.',
    'Một hợp âm trưởng gồm ba nốt của hợp âm: 1, 3, 5.',
    'Đổi giọng vẫn giữ nguyên các số La Mã.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Hợp âm trưởng thường nghe êm và đứng yên.',
        'Hợp âm 7 nghe bồn chồn, hơi gắt và muốn đi tiếp.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Thêm một nốt cách root một cung (hai phím) bên dưới—viết là ♭7—vào triad trưởng là được hợp âm dominant 7 (1, 3, 5, ♭7). Với hợp âm D, thêm nốt C vào D–F♯–A sẽ thành D7.',
        'Số 7 gọi tên loại hợp âm (D7 là hợp âm dominant 7); số La Mã V7 gọi tên vai trò trong giọng (D7 là V7 trong giọng G, A7 trong giọng D, E7 trong giọng A).',
        'Trong giọng G, D7 kéo rất mạnh về G vì C (♭7 của D7) nằm ngay trên B (bậc 3 của G) đúng nửa cung. Trên đàn, gảy dây 2 phím 1 (C) rồi dây 2 buông (B) để nghe bước rơi đó.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Trong từng cặp V → V7 bên dưới, chỉ một nốt hạ xuống hai phím từ quãng 8 của root về ♭7. Chú ý dấu × để không quạt vào các dây cần bỏ.',
        'Gảy riêng dây thay đổi khi chuyển V → V7, rồi quạt V → V7 → I trên đàn trước khi vào vòng tập.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Tìm lại hợp âm cho bài Twinkle Twinkle Little Star ở giọng G, lần này có thêm V7 bên cạnh I, IV và V. Đặt V7 ở những chỗ giai điệu sắp quay về I.',
        'Cả V và V7 đều được tính đúng, nên hãy thử đổi một ô giữa V và V7 để nghe thêm lực kéo về nhà.',
        'Khi đúng cả 24 ô, cầm đàn quạt theo nút Phát ở giọng G, rồi đổi Giọng sang D hoặc A.',
      ],
    },
  },
  blocks: {
    plain: {
      intro: 'Bấm Trưởng thường và Hợp âm 7 ở mục Nghe mẫu trước để so D với D7, rồi bấm Bắt đầu cho tám câu hỏi. Nhắm đạt ít nhất 6 / 8 câu đúng ngay lần đầu; nếu sai, bấm Nghe so sánh hoặc chỉnh Tốc độ quạt ở trên về Chậm.',
      ask: 'Trưởng thường hay hợp âm 7?',
      answers: {
        plain: 'Trưởng thường',
        seventh: 'Hợp âm 7',
      },
      right: 'Đúng: {answer} ({detail}).',
      wrong: 'Đó là {answer} ({detail}). Nghe so sánh: trước là {other} ({otherDetail}), sau là {answer} ({detail}).',
    },
    sevenths: {
      intro: 'Đổi qua lại giữa D và D7 (hoặc chọn Root khác) rồi bấm Từng nốt để nghe nốt ♭7 được thêm lên trên 1, 3 và 5.',
    },
    pull: {
      intro: 'Ở Giọng G, bấm Dừng ở V7 để nghe G–C–D7 bị bỏ lửng, rồi bấm Về I để nghe D7 đáp về G. Bạn cũng có thể thử sang giọng D và A.',
    },
    inG: {
      intro: 'Giọng G: D (V) và D7 (V7). Bỏ dây 6 và 5 (×); trên dây 2, dời từ phím 3 (D) xuống phím 1 (C, bậc ♭7). Bấm Quạt trên cả hai thẻ để so sánh.',
    },
    inD: {
      intro: 'Giọng D: A (V) và A7 (V7). Bỏ dây 6 (×); nhấc ngón ở dây 3 phím 2 để dây 3 buông vang nốt G (bậc ♭7). Bấm Quạt trên cả hai thẻ.',
    },
    inA: {
      intro: 'Giọng A: E (V) và E7 (V7). Quạt cả sáu dây; nhấc ngón ở dây 4 phím 2 để dây 4 buông vang nốt D (bậc ♭7). Bấm Quạt trên cả hai thẻ.',
    },
    loop: {
      intro: 'Bấm Phát, chờ một bar đếm vào 1 2 3 4 rồi quạt I–IV–V7–I theo kiểu D-D-D-DU (hạ Tempo nếu 85 BPM hơi nhanh). Nhắm chơi sạch hai vòng liên tiếp ở giọng G (G–C–D7–G), rồi đổi Giọng sang D (D–G–A7–D) và A (A–D–E7–A).',
    },
    with7: {
      intro: 'Bấm Nghe giai điệu để nghe trước (mỗi bar có hai ô). Bấm vào một ô rồi chọn nút hợp âm—mỗi nút sẽ quạt hợp âm đó—rồi bấm Phát để nghe thử và bấm Kiểm tra khi xong.',
      ask: 'Chọn hợp âm cho mỗi ô',
      result: 'Đúng {right} / {total} ô.',
      allRight: 'Tất cả các ô đều đúng. Bấm Phát và thử so V với V7 ở những chỗ giai điệu quay về I.',
    },
  },
  check: [
    {
      question: 'Nốt bổ sung vào hợp âm trưởng để tạo thành hợp âm 7 là…',
      options: ['♭7', '7', '6'],
      why: 'Hợp âm dominant 7 thêm nốt ♭7, cách root một cung bên dưới, vào triad trưởng (1, 3, 5, ♭7).',
    },
    {
      question: 'Trong giọng G, hợp âm V7 là…',
      options: ['D7', 'G7', 'C7'],
      why: 'Hợp âm V trong giọng G trưởng là D, do đó hợp âm V7 là D7.',
    },
    {
      question: 'Hợp âm V7 tạo sức căng và muốn kéo về hợp âm nào nhất?',
      options: ['I', 'IV', 'vi'],
      why: 'Nốt ♭7 của hợp âm V7 tựa trực tiếp vào bậc 3 của hợp âm I, tạo lực hút mạnh mẽ về nhà ở I.',
    },
  ],
  canDo: [
    'Tôi có thể nghe ra sự khác biệt giữa hợp âm trưởng thường và hợp âm 7.',
    'Tôi có thể chơi D7, A7 và E7.',
    'Tôi có thể chơi I–IV–V7–I trong ba giọng (G, D, A).',
  ],
};
