import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Hợp âm 7 hút về nhà',
  summary: 'Làm quen với hợp âm dominant 7: thêm nốt ♭7 để tạo sức hút mạnh mẽ kéo về hợp âm I.',
  goal: 'Sau buổi học này bạn có thể nghe ra hợp âm 7, chơi D7, A7 và E7, và dùng V7 để dẫn về I.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Hợp âm V hút mạnh về I.',
    'Một hợp âm có ba chord tone: 1, 3, 5.',
    'Đổi giọng vẫn giữ nguyên các con số.',
  ],
  parts: {
    listen: {
      title: 'Lắng nghe',
      body: [
        'Hợp âm trưởng nghe mộc mạc và an định.',
        'Hợp âm 7 nghe bồn chồn, hơi gắt và muốn chuyển động.',
        'Hãy lắng nghe một hợp âm được quạt: bạn có phân biệt được nó là hợp âm thường hay có thêm nốt 7 không?',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Thêm một nốt cách root một cung bên dưới (viết là ♭7) vào hợp âm trưởng để tạo hợp âm dominant 7 (1, 3, 5, ♭7). Chữ 7 nói về cấu tạo hợp âm: ví dụ G7 là G–B–D thêm F, còn D7 là D–F♯–A thêm C.',
        'Chữ số La Mã V nói về vị trí và vai trò so với âm chủ: G7 là V7 trong giọng C (F rơi nửa cung xuống E của C), còn D7 là V7 trong giọng G (C rơi nửa cung xuống B của G).',
        'Bạn có thể tự thử G → G7 → C trên đàn thật để nghe F → E. Khi bấm Phát ở giọng G bên dưới, hãy nghe D7 → G: nốt C (♭7 của D7) hạ nửa cung xuống B (bậc 3 của G).',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'So sánh ba cặp hợp âm, mỗi cặp gồm một hợp âm V và hợp âm V7 tương ứng: D và D7 ở giọng G, A và A7 ở giọng D, E và E7 ở giọng A. Trong mỗi cặp, chỉ một ngón tay thay đổi.',
        'Sau đó quạt I–IV–V7–I bắt đầu ở giọng G (G–C–D7–G), nghe C (♭7 của D7) xuống B (bậc 3 của G), rồi thử sang giọng D và A.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Chơi lại bài Twinkle Twinkle Little Star, lần này có thêm lựa chọn hợp âm V7.',
        'Dùng V7 ở nơi giai điệu chuẩn bị quay về nhà ở I.',
        'Cả V và V7 đều được chấp nhận, nhưng hãy nghe cách V7 tạo thêm sức hút.',
      ],
    },
  },
  blocks: {
    plain: {
      intro: 'Hợp âm 7 nghe bồn chồn và muốn chuyển động, trong khi hợp âm trưởng thường nghe êm dịu.',
      ask: 'Thường, hay có thêm nốt 7?',
      answers: {
        plain: 'Thường',
        seventh: 'Có thêm nốt 7',
      },
      right: 'Đúng: {answer}. Hợp âm là {detail}.',
      wrong: 'Đó là {answer}: {detail}. Hãy nghe hợp âm còn lại, rồi nghe lại hợp âm này.',
    },
    sevenths: {
      intro: 'Thêm nốt cách root một cung bên dưới (♭7) vào triad trưởng để tạo thành hợp âm dominant 7.',
    },
    pull: {
      intro: 'Chỉ tập trung vào phần đầu: quan sát nốt ♭7 của V7 nghiêng về bậc 3 của I (V7 → I). Vòng ii–V–I sẽ học sau.',
    },
    inG: {
      intro: 'Trong giọng G: V là D và V7 là D7. Để ý chỉ có một ngón tay thay đổi để thêm C (♭7 của D7).',
    },
    inD: {
      intro: 'Trong giọng D: V là A và V7 là A7. Nhấc một ngón tay ra để tạo nốt ♭7.',
    },
    inA: {
      intro: 'Trong giọng A: V là E và V7 là E7. Tương tự, chỉ cần đổi một ngón tay.',
    },
    loop: {
      intro: 'Quạt I–IV–V7–I ở 85 BPM, bắt đầu ở giọng G (D7 → G: nghe C xuống nửa cung về B). Sau đó thử ở giọng D và A.',
    },
    with7: {
      intro: 'Giai điệu quen thuộc, lần này có thêm V7: hãy dùng nó ở nơi giai điệu chuẩn bị về nhà.',
      ask: 'Chọn hợp âm cho mỗi ô',
      result: 'Đúng {right} trên {total} ô.',
      allRight: 'Hoàn toàn chính xác: bạn đã dùng V7 để dẫn về nhà!',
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
      why: 'Hợp âm V trong giọng G major là D, do đó hợp âm V7 là D7.',
    },
    {
      question: 'Hợp âm V7 tạo sức căng muốn dẫn về nhất là…',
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
