import type { MelodyEchoCopy, SessionCopy } from '../types';

const echo: MelodyEchoCopy = {
  intro:
    'Bấm Bắt đầu để nốt đầu sáng lên trên cần đàn (câu đầu bắt đầu từ A ở phím 5 dây 6). Dò nốt thứ hai trên đàn rồi bấm chấm tương ứng để kiểm tra. Làm tương tự với nốt thứ ba. Bấm Nghe lại bất cứ lúc nào, rồi bấm Tiếp theo để thử thêm vài câu.',
  ask: 'Bạn tìm được nốt tiếp theo chưa?',
  right: 'Đúng cao độ.',
  higher: 'Thử một nốt cao hơn.',
  lower: 'Thử một nốt thấp hơn.',
  done: 'Bạn đã tìm được bốn câu bằng tai.',
};

export const vi: SessionCopy = {
  title: 'Năm nốt trong box 1',
  summary: 'Nghe và tìm một câu ba nốt trong A minor pentatonic.',
  goal: 'Chơi một câu ngắn qua hai dây, giữ đều phách và ngắt tiếng đúng lúc.',
  needs: 'Một cây đàn đã lên dây và một miếng gảy. Khoảng 15–20 phút.',
  recap: ['Nốt A nằm ở phím 5 trên dây 6.', 'Ngân nga root để nghe chỗ câu nhạc có thể dừng.'],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Bấm Bắt đầu để nghe ba nốt như một câu hát ngắn, rồi ngân nga lại bằng một tiếng “la” cho mỗi nốt. Khi nghe lại, để ý cao độ đi lên hay đi xuống sau nốt đầu.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Số 5 trong “pentatonic” là năm tên nốt. Dọc dây 6, bảy nốt của giọng A thứ là A–B–C–D–E–F–G (phím 5–7–8–10–12–13–15, sẽ học kỹ ở buổi 31). Lược bỏ B (bậc 2) và F (bậc ♭6) để còn năm nốt: A, C, D, E và G.',
        'Đo từ A theo chuẩn A major scale (1–2–3–4–5–6–7), năm nốt đó là 1 (A), ♭3 (C, 3 nửa cung), 4 (D, 5 nửa cung), 5 (E, 7 nửa cung) và ♭7 (G, 10 nửa cung).',
        'Thay vì chạy dọc một dây, bạn gấp năm bậc đó qua các dây kế nhau trong khoảng phím 5–8: đó là box 1 của A minor pentatonic. Box có nhiều hơn năm chấm vì năm nốt này lặp lại ở các quãng 8 cao hơn.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Trước khi bật backing, đếm to và đều “một, hai, ba, bốn”. Gảy A ở phách 1, C ở phách 2 và D ở phách 3. Đến phách 4, chạm nhẹ vào dây đang ngân để ngắt tiếng và vẫn đếm to “bốn” để vào lại A đúng phách 1.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Trước tiên, tìm bốn câu ba nốt mới bằng tai trong box 1, ngân nga cả câu trước khi dò trên đàn. Sau đó quay lại backing ở phần Chơi (Giọng A) và chơi A–C–D hai lượt liền nhau. Sau dấu lặng ở phách 4, nghe xem nốt A của lượt thứ hai có rơi gọn vào phách 1 không.',
      ],
    },
  },
  blocks: {
    call: echo,
    tab: {
      intro:
        'Tab dùng sáu dòng: dây 6 (dày nhất) ở dưới cùng, dây 1 (mảnh nhất) ở trên cùng. Đọc từ trái sang phải: mỗi số là phím bấm trên dây đó, số 0 là dây buông, các số xếp dọc được gảy cùng lúc. Bấm Chơi đoạn tab, hoặc bấm vào từng số để xem vị trí trên cần đàn.',
    },
    formula: {
      intro:
        'Bấm Phát công thức để nghe A minor pentatonic dọc dây 6, từ phím 5 (A) đến phím 17 (A cao hơn một quãng 8). Mỗi số có dấu + cho biết tiến thêm bao nhiêu phím: +3 từ A sang C, rồi +2 từ C sang D.',
    },
    box: {
      intro:
        'Box 1 nằm trong phím 5–8. Chuyển Nhãn sang Tên nốt, rồi tìm A và C trên dây 6 (phím 5 và 8) cùng D trên dây 5 (phím 5). Bấm lần lượt ba chấm đó, bấm Phát box để nghe trọn box, rồi chơi A–C–D trên đàn mà không dịch tay.',
    },
    fingers: {
      intro:
        'Giữ Từ phím ở 5 và Nốt mỗi phách ở 1, rồi bấm Bắt đầu. Luân phiên gảy xuống và gảy lên (alternate picking), mỗi ngón một phím qua dây 6 và dây 5 cho đến khi một lượt nghe đều tay. Khi quay lại câu A–C–D, dùng ngón trỏ ở phím 5, ngón út ở phím 8, rồi chuyển ngón trỏ sang dây 5.',
    },
    backing: {
      intro:
        'Giữ Giọng ở A (giảm tempo nếu 80 BPM còn nhanh) rồi bấm Phát. Chơi A (dây 6 phím 5), C (dây 6 phím 8) và D (dây 5 phím 5) theo lượt gảy xuống, lên, xuống và ngắt tiếng ở phách 4. Nhắm chơi sạch hai bar liền nhau, rồi trọn một vòng bốn bar. Khi sang Dm, các bậc tô nổi đổi sang tính từ Dm nhưng ba phím bạn bấm vẫn giữ nguyên.',
    },
    scales: {
      intro:
        'Nghe thử Minor pentatonic và Major scale ở mục Nghe mẫu trước, rồi bấm Bắt đầu. Hai câu cùng bắt đầu từ một nốt và kết ở quãng 8 trên: nghe bước từ nốt đầu sang nốt thứ hai (ba phím ở minor pentatonic như A lên C; hai phím ở major scale). Nhắm đạt ít nhất 6/8 câu đúng ngay lần đầu.',
      ask: 'Bạn vừa nghe scale nào?',
      answers: { pentatonic: 'Minor pentatonic', majorScale: 'Major scale' },
      right: 'Đúng. Bạn vừa nghe {answer} từ {detail}.',
      wrong: 'Đó là {answer} từ {detail}. Nghe so sánh: trước là {other}, sau là {answer}.',
    },
    echo: {
      ...echo,
      intro:
        'Bấm Bắt đầu để nghe một câu từ nốt đang sáng trong box 1. Dò hai nốt còn lại trên đàn trước khi bấm chấm để kiểm tra, rồi bấm Tiếp theo cho đến khi xong bốn câu.',
    },
  },
  check: [
    {
      question: 'Trong A minor pentatonic, A là bậc mấy?',
      options: ['♭3', '1', '5'],
      why: 'A là root, tức bậc 1.',
    },
    {
      question: 'Con số trên một dòng tab cho biết điều gì?',
      options: ['Phách', 'Ngón tay', 'Phím đàn'],
      why: 'Dòng cho biết dây, số cho biết phím.',
    },
    {
      question: 'Khi đến dấu lặng, bạn cần nghe gì từ đàn của mình?',
      options: ['Đàn im tiếng', 'Nốt cuối còn ngân', 'Một dây buông'],
      why: 'Chạm nhẹ vào dây để ngắt tiếng trong khi backing vẫn chạy.',
    },
  ],
  canDo: [
    'Tôi có thể ngân nga một câu ba nốt rồi tìm lại trong box 1.',
    'Tôi có thể chơi câu ba nốt qua hai dây hai lần đúng nhịp, các nốt đều tiếng và đàn im ở dấu lặng.',
  ],
};
