import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Ba nốt mỗi dây',
  summary:
    'Thêm passing note vào một lick quen thuộc rồi chuyển dây đúng nhịp trong scale đủ bảy nốt.',
  goal: 'Chơi một lick có thêm một nốt của scale và chuyển dây ở thế 1 mà không mất phách.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'A minor pentatonic có A, C, D, E và G.',
    'Passing note nối hai nốt trong một câu nhạc.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Gõ chân theo bốn tiếng click. Cả hai câu chạy đều đi lên trên cùng một scale ở cùng tempo—nghe xem giữa hai tiếng click có hai nốt hay ba nốt.',
        'Tiếp theo, nghe một nốt thêm vào làm câu pentatonic quen thuộc đổi màu ra sao: xen B vào giữa A và C sẽ kéo câu nhạc dẫn thẳng vào C.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'A natural minor scale thêm hai nốt vào A minor pentatonic: B (bậc 2) và F (bậc ♭6). Vì scale bảy nốt dùng mỗi chữ cái A–G đúng một lần và xếp ba nốt lên mỗi dây, bắt đầu từ từng bậc trên dây 6 sẽ tạo ra bảy thế dọc cần đàn.',
        'Tách riêng hai ý: ba nốt mỗi dây cho tay bấm biết vị trí nốt trên cần đàn, còn triplet cho hai tay biết thời điểm chơi—ba nốt cách đều trong một phách.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Trước khi bấm chạy bài tập, hãy tự gõ chân ở một tempo đều và chơi sáu nốt đầu của G major scale (phím 3, 5, 7 dây 6 rồi phím 3, 5, 7 dây 5) theo hai cách: trước hết bằng nốt móc đơn đều (“1 và 2 và 3 và”, đổi sang dây 5 ở tiếng “và” sau phách 2), rồi bằng triplet (“1 trip-let, 2 trip-let”, đổi dây ngay phách 2). Ngón tay bấm giữ nguyên vị trí trong khi chỗ chuyển dây rơi thẳng vào phách.',
        'Sau đó dùng bản đồ giọng bên dưới để tìm thế 1 của A natural minor scale (phím 5–10) và nghe A–B–C–E trên drone A trầm.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Phát backing giọng A thứ (Am–G–F–G). Ở bar 1 (Am), chơi A–C–E vào phách 1, 2, 3 (dây 6 phím 5 và 8, dây 5 phím 7) rồi nghỉ phách 4. Lượt sau khi Am quay lại, xen B (dây 6, phím 7) vào tiếng “và” sau phách 1 để chơi A–B–C–E, nghe B kéo vào C.',
        'Tiếp theo thêm F ở bar 3–4 (F → G): chơi E vào phách 3 (dây 5, phím 7) và F vào phách 4 (dây 5, phím 8), rồi chuyển gọn sang G (dây 4, phím 5) ngay phách 1 của G. Nhắm chơi sạch hai vòng bốn bar liên tiếp ở giọng A, sau đó đổi Giọng sang E (từ dây 6 buông) hoặc D (từ phím 10 dây 6) để dời cùng shape đó.',
      ],
    },
  },
  blocks: {
    pulse: {
      intro:
        'Giữ Giọng ở G và bấm cả hai nút dưới Nghe mẫu trước rồi mới bấm Bắt đầu. Phách 1 có tiếng click nhấn; dùng Nghe lại bất cứ lúc nào, và nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu ở G trước khi thử A, C, D hoặc Tất cả.',
      ask: 'Mỗi phách có bao nhiêu nốt cách đều nhau?',
      answers: { eighths: 'Hai nốt móc đơn', triplets: 'Ba nốt triplet' },
      right: 'Đúng. Giọng {detail} trưởng: {answer}.',
      wrong: 'Giọng {detail} trưởng: {answer}. Nghe so sánh: {other} trước, rồi {answer} ở cùng tempo.',
    },
    passing: {
      intro:
        'Hạ Tempo xuống 70–75 BPM nếu 88 BPM hơi nhanh, rồi bấm Phát. Ở bar 1 app chơi A–C–E vào phách 1–2–3 (dây 6 phím 5 và 8, dây 5 phím 7; nghỉ phách 4); ở bar 2 app xen thêm B (dây 6, phím 7, ghi số 2) vào tiếng “và” sau phách 1. Chơi lại cả hai bar trên đàn ở bar 3–4 khi hiện “Đến lượt bạn đáp”, và bấm vào chấm bất kỳ để kiểm tra cao độ.',
    },
    spelling: {
      intro:
        'Giọng mở sẵn ở F (F–G–A–B♭–C–D–E). Đổi Bậc 4 từ B♭ sang A♯ để thấy chữ A bị dùng hai lần còn chữ B bị trống. Sau đó chọn C để xem C–D–E–F–G–A–B—đúng bảy nốt của A natural minor scale, nơi B và F được thêm vào A minor pentatonic.',
    },
    strings: {
      intro:
        'Đổi Nhãn sang Tên nốt để thấy G–A–B trên dây 6 (phím 3, 5, 7) và C–D–E trên dây 5 (phím 3, 5, 7), rồi đổi sang Ngón bấm để xem ba shape trên từng dây (+2 +2, +1 +2, +2 +1). Bấm Phát thế này hoặc bấm lần lượt sáu chấm trên dây 6 và dây 5 để nghe chỗ chuyển dây.',
    },
    tile: {
      intro:
        'Thế 1 mở sẵn cạnh thế 2 với 12 nốt dùng chung (hai nốt mỗi dây) được khoanh tròn. Bấm Lên thế này, xuống thế kế để nghe cách nối hai thế, rồi bấm lần lượt từ 2 đến 7 cho tới khi thế 7 quay vòng về thế 1.',
    },
    triplets: {
      intro:
        'Giữ Thế ở 1, Mẫu ở Thẳng và Chiều ở Lên (hạ Tempo xuống dưới 60 BPM nếu cần), rồi bấm Bắt đầu. Nhìn tiếng đếm trên tab (“1 trip let, 2 trip let”): mỗi tiếng click mở đầu một dây mới, bắt đầu từ phím 3–5–7 trên dây 6 rồi 3–5–7 trên dây 5. Chơi sạch hai lượt liên tiếp—chuyển dây đúng ngay tiếng click—rồi mới tăng Tempo thêm 5 BPM.',
    },
    keys: {
      intro:
        'Chọn C (phím 8) ở Giọng trưởng, đổi Scale sang A thứ rồi chọn Thế 1 (phím 5–10). C major scale và A natural minor scale dùng chung bộ nốt nhưng khác root. Bấm Từ root tới root trên drone để nghe A làm root, rồi chơi A–B–C trên dây 6 (phím 5, 7, 8; ghi 1, 2, ♭3) và E trên dây 5 (phím 7, ghi 5) cho đều nhịp.',
    },
    rock: {
      intro:
        'Giữ Giọng ở A (hạ Tempo xuống 70–75 BPM nếu 88 BPM hơi nhanh) rồi bấm Phát. Để ý sơ đồ làm sáng các nốt của hợp âm theo từng bar: B (dây 6, phím 7) sáng lên là bậc 3 trên G, và F (dây 5, phím 8) sáng lên là 1 trên F. Bấm vào chấm bất kỳ để nghe kiểm tra cao độ trước khi đánh.',
    },
  },
  check: [
    {
      question: 'Nốt nào dẫn từ A tới C trong A natural minor scale?',
      options: ['B', 'B♭', 'C♯'],
      why: 'B là bậc 2 (phím 7 dây 6), nằm giữa A và C.',
    },
    {
      question: 'Triplet mô tả điều gì?',
      options: [
        'Số phím trong một shape',
        'Số dây cần chuyển qua',
        'Ba nốt cách đều trong một phách',
      ],
      why: 'Triplet nói về thời điểm gảy. Ba nốt mỗi dây nói về cách đặt ngón.',
    },
    {
      question: 'Bắt đầu từ mỗi bậc của scale đủ nốt sẽ được mấy thế?',
      options: ['Năm', 'Bảy', 'Mười hai'],
      why: 'Mỗi bậc trong bảy bậc có thể làm nốt đầu của một thế trên dây 6.',
    },
  ],
  canDo: [
    'Tôi nghe ra được câu chạy scale xếp hai nốt móc đơn hay ba nốt triplet vào mỗi phách.',
    'Tôi chơi được ba nốt đều nhau trên mỗi dây ở thế 1 giọng G trưởng và chuyển sang dây kế tiếp đúng tiếng click.',
    'Tôi thêm được B (dây 6, phím 7) hoặc F (dây 5, phím 8) vào một lick A minor pentatonic trên backing rock mà vẫn giữ vững phách.',
  ],
};
