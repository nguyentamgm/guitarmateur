import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Nối các box pentatonic',
  summary: 'Dùng một nốt chung để chuyển giữa box 1 và box 2, rồi tập chơi các nốt theo nhóm.',
  goal: 'Chuyển từ box 1 sang box 2 rồi quay lại đúng nhịp, và nghe câu chạy thay đổi khi đổi thứ tự các nốt.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Box 1 của A minor pentatonic bắt đầu ở phím 5 trên dây 6.',
    'Nốt A ở cùng phím trên dây 1 cao hơn hai quãng 8.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Để ý câu chạy đi tiếp thế nào sau hai hoặc ba nốt đầu. Chạy thẳng đi lên từng nốt một trong scale mà không quay xuống. Bộ ba đi lên ba nốt rồi lùi xuống một nốt để bắt đầu bộ ba tiếp theo. Cách một bỏ qua ngay nốt kế tiếp trong scale rồi quay lại chơi nốt vừa bỏ.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Hai box kề nhau dùng chung một cạnh: trên mỗi dây, nốt cao của box này là nốt thấp của box kế. Trên dây 1, phím 5 (A) thuộc box 1 và phím 10 (D) thuộc box 2, còn phím 8 (C) nằm trong cả hai. Dời tay ở phím 8 để với tới phím 10 thoải mái, rồi dời ngược qua phím 8 về phím 5.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Một sequence lặp lại cùng một mẫu ngắn từ từng nốt kế tiếp trong scale. Với bộ ba, chơi A–C–D rồi C–D–E với tốc độ đều: nhóm thứ hai bắt đầu cao hơn một nốt trong scale, ở C. Hát nốt C trước khi chơi nhóm thứ hai, rồi thử hát nốt mở đầu nhóm thứ ba và kiểm tra lại với nốt D ở dây 5, phím 5.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Đếm bốn phách chậm và đều. Trên dây 1, chơi A–C–D ở phím 5–8–10 vào phách 1, 2, 3 rồi nghỉ ở phách 4. Giữ nguyên nhịp, chơi D–C–A ở phím 10–8–5 vào ba phách tiếp theo rồi nghỉ ở phách 4. Đặt mục tiêu chơi sạch hai lượt đi–về liên tiếp mà không khựng lại khi dời tay ở phím 8.',
      ],
    },
  },
  blocks: {
    phrase: {
      intro:
        'Nghe thử Chạy thẳng, Bộ ba và Cách một ở mục Nghe mẫu trước, rồi bấm Bắt đầu. Ngân nga vài nốt đầu và để ý chỗ câu chạy nhảy qua nốt hoặc quay xuống lần đầu. Đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu.',
      ask: 'Bạn vừa nghe kiểu chạy nào?',
      answers: { straight: 'Chạy thẳng', threes: 'Bộ ba', skips: 'Cách một' },
      right: 'Đúng. {answer} trong {detail} minor pentatonic.',
      wrong:
        'Đó là {answer} trong {detail} minor pentatonic. Nghe lại đúng các nốt đó chậm hơn.',
    },
    join: {
      intro:
        'Với cặp 1→2 đang chọn, bấm các phím 5 (1), 8 (♭3, có vòng tròn) và 10 (4) trên dây 1 rồi đi ngược lại. Để ý mỗi dây còn lại cũng có một nốt chung được khoanh, rồi bấm Lên box này, xuống box kế để nghe hai box nối liền.',
    },
    map: {
      intro:
        'Chọn lần lượt box 1 đến box 5 và bấm Phát box để nghe từng box. Chuyển Nhãn sang Tên nốt để xem nốt mở đầu của từng box trên dây 6 (A, C, D, E, G—box 5 vòng xuống phím 2–5 ngay dưới box 1). Buổi hôm nay chỉ cần tập trên box 1 và box 2.',
    },
    patterns: {
      intro:
        'Giữ nguyên box 1, Bộ 3 và Lên, giảm Tempo nếu 60 BPM thấy nhanh, rồi bấm Bắt đầu. Nhìn sáu nốt đầu trên tab và chơi trên đàn: nhóm 1 là dây 6 phím 5–8 rồi dây 5 phím 5 (A–C–D), nhóm 2 là dây 6 phím 8 rồi dây 5 phím 5–7 (C–D–E). Khi hai nhóm này đã gọn theo click, thử đổi sang Bộ 4 (A–C–D–E) và Cách một (A–D, C–E).',
    },
    cross: {
      intro:
        'Thử chơi câu này trên đàn trước. Với cặp 1→2 đang chọn, bấm phím 5, 8, 10 trên dây 1 theo cả hai chiều để so cao độ. Khi dây 1 đã đều, thử đúng kiểu chuyển ba nốt đó trên dây 2 ở phím 5–8–10, dời tay ở phím 8 (G) được khoanh.',
    },
  },
  check: [
    {
      question: 'Trên dây 1, nốt nào nằm trong cả box 1 và box 2?',
      options: ['A ở phím 5', 'C ở phím 8', 'D ở phím 10'],
      why: 'Cùng một nốt C ở phím 8 nằm trong cả hai box. Dùng nốt đó để dời tay theo cả hai chiều.',
    },
    {
      question: 'Khi chơi sequence bộ ba, sau A–C–D là nhóm nào?',
      options: ['Lặp lại A–C–D', 'D–E–G', 'C–D–E'],
      why: 'Nhóm tiếp theo bắt đầu ở C, nốt liền sau A trong scale.',
    },
    {
      question: 'Hai box pentatonic kề nhau dùng chung bao nhiêu vị trí dây–phím?',
      options: ['Sáu', 'Năm', 'Mười hai'],
      why: 'Hai box dùng chung năm tên nốt và trùng nhau ở sáu vị trí dây–phím—mỗi dây có một nốt chung giữa hai box.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được câu chạy pentatonic đi thẳng, theo bộ ba hay cách một.',
    'Tôi chơi được A–C–D từ box 1 sang box 2 rồi chơi D–C–A từ box 2 về box 1, giữ đều phách qua cả hai lần dời tay.',
    'Tôi chơi được hai nhóm đầu của sequence bộ ba trong box 1 và hát được nốt mở đầu nhóm thứ hai.',
  ],
};
