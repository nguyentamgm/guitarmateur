import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Xây câu nhạc với motif',
  summary: 'Lặp một ý ngắn, đổi nốt đáp khi hợp âm đổi và chừa chỗ cho câu nhạc.',
  goal: 'Hát và chơi một motif ba nốt, đổi nốt kết theo hợp âm mới và giữ nhịp qua một bar trống.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Nốt của hợp âm cho lick một chỗ đáp chắc chắn.',
    'Vẫn đếm qua dấu lặng để biết lúc nào vào lại.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Mỗi lượt dài ba bar trên backing rock (i–VII–VI). Gõ chân theo phách và nghe xem có ý nào bạn hát lại được không: hoặc một motif ba nốt lặp lại kèm dấu lặng ở phách 4 rồi đổi nốt kết ở bar 3, hoặc một chuỗi nốt móc đơn chạy liền không nghỉ.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Motif là một ý nhạc ngắn mà tai nhận ra ngay khi nó trở lại. Giữ các nốt đầu và tiết tấu giúp câu nhạc nghe có chủ đích; chỉ đổi nốt cuối giúp cùng ý đó khớp với hợp âm mới.',
        'Bar thứ tư để trống cũng là một phần của câu nhạc. Chừa chỗ trống giúp người nghe cảm nhận rõ ý bạn vừa chơi và cho bạn một nhịp thở trước khi vào lại ở phách 1.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Bắt đầu với hai bar đầu trên Am và G. Hát và gảy A–C–E vào phách 1, 2 và 3 (dây 6 phím 5 và 8, dây 5 phím 7), rồi nghỉ ở phách 4. Lặp lại đúng tiết tấu đó trên G, và đếm thành tiếng qua bar 3 và 4 cho tới khi hai bar đầu thật đều.',
        'Giờ thêm bar 3 trên F: giữ A và C ở phách 1 và 2, rồi nhích lên một phím từ E sang F (dây 5, phím 8—root của F) ở phách 3 và nghỉ ở phách 4. Để trống cả bar 4, đếm rõ 1–2–3–4 rồi đáp lại vào A đúng phách 1 của Am. Đặt mục tiêu hai vòng bốn bar sạch tiếng liên tiếp.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Bấm Nghe motif bên dưới để kiểm tra nhịp và nốt đáp F ở bar 3 cùng tiếng click metronome. Hát theo một lần, rồi tự chơi sạch đủ bốn bar trên đàn không cần backing.',
        'Cuộn lên backing rock ở phần Chơi và thử một biến thể sau khi đã gọn hai vòng ở giọng A: hoặc giữ F ngân qua cả phách 3 và 4 của bar 3 (vẫn để trống bar 4), hoặc đổi Giọng sang E hay D và chơi cùng motif bốn bar đó từ root mới trên dây 6 (dây 6 buông ở E, phím 10 ở D).',
        'Để luyện tai thêm, dùng sơ đồ ở cuối phần này để tìm thêm một ý ngắn trong box 1.',
      ],
    },
  },
  blocks: {
    idea: {
      intro:
        'Giữ Giọng ở A và nghe cả hai lựa chọn ở mục Nghe mẫu trước rồi mới bấm Bắt đầu. Dùng Nghe lại bất cứ lúc nào, và đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu ở giọng A trước khi thử E, G, D hoặc Tất cả.',
      ask: 'Bạn nghe một motif hay một câu chạy liền?',
      answers: { motif: 'Motif có nốt kết mới', noodling: 'Câu chạy liền' },
      right: 'Đúng. Đó là {answer} ở giọng {detail} thứ.',
      wrong:
        'Đó là {answer} ở giọng {detail} thứ. Khi nghe lại, để ý xem bar 2 có lặp lại bar 1 kèm dấu lặng ở phách 4 không, hay các nốt móc đơn chạy liền không nghỉ.',
    },
    phrase: {
      intro:
        'Đổi Backing sang Rock i–VII–VI–VII (hạ Tempo nếu 100 BPM hơi nhanh) rồi bấm Phát backing. Theo dõi tab và chú thích qua cả bốn bar: ý nhạc (bar 1), lần lặp (bar 2), đoạn kết mới trên F (bar 3) và bar trống ghi “bạn” (bar 4). Bấm Ý mới một lần để thấy một motif khác giữ nguyên khung bốn bar đó.',
    },
    rock: {
      intro:
        'Giữ Giọng ở A (Am–G–F–G), hạ Tempo xuống 70–75 BPM nếu 88 BPM hơi nhanh, rồi bấm Phát. F (dây 5, phím 8) nằm ngoài box A minor pentatonic nhưng vẫn hiện trong cùng vùng phím—để ý chấm này sáng lên là 1 khi bar 3 (F) vang lên. Bấm vào bất kỳ chấm nào để nghe; khi đã vững giọng A, thử sang E hoặc D.',
    },
    model: {
      intro:
        'Gõ chân theo tiếng click khi A–C–E lặp ở bar 1–2, rồi nghe nốt F (phím 8, dây 5) ở bar 3 và đếm đủ bốn tiếng click trong bar thứ tư để trống. Bấm vào bất kỳ số phím nào trên tab để nghe riêng nốt đó.',
      label: 'Tab motif bốn bar có nốt kết mới và một bar nghỉ',
      play: 'Nghe motif',
    },
    ear: {
      intro:
        'Bài luyện tai tùy chọn: giữ Giọng thứ ở A, Độ dài ở Một bar và Trợ giúp ở Cho sẵn nốt đầu (chấm sáng trên cần đàn đã được điền sẵn). Bấm Nghe, tìm các nốt còn lại trên đàn của bạn trước rồi bấm chúng theo thứ tự trên cần đàn. Khi đúng ngay lần đầu 3 ý, chuyển Trợ giúp sang Không trợ giúp.',
    },
  },
  check: [
    {
      question: 'Làm sao để tai vẫn nhận ra motif sau khi đổi nốt kết?',
      options: ['Đổi tiết tấu của từng nốt', 'Giữ các nốt đầu và tiết tấu', 'Kéo dài mọi nốt'],
      why: 'Phần mở đầu lặp lại giúp tai nhận ra ý nhạc trước khi nốt kết thay đổi.',
    },
    {
      question: 'Nốt kết nào đáp vào root khi hợp âm thứ ba là F?',
      options: ['E', 'G', 'F'],
      why: 'F (phím 8, dây 5) cao hơn E (phím 7) một phím và là root của hợp âm F.',
    },
    {
      question: 'Làm sao để giữ đúng chỗ qua bar thứ tư?',
      options: [
        'Đếm đủ bốn phách qua dấu lặng',
        'Vào lại đầu vòng ngay khi nốt cuối tắt',
        'Gảy vào mỗi phách',
      ],
      why: 'Backing vẫn có bốn phách trong bar đó. Đếm đủ để vào lại đúng lúc.',
    },
  ],
  canDo: [
    'Tôi nghe ra được đâu là motif lặp lại có dấu lặng và đâu là câu móc đơn chạy liền.',
    'Tôi hát và chơi được A–C–E ở phách 1–3 kèm dấu lặng ở phách 4 trên Am và G mà vẫn giữ phách.',
    'Tôi đổi được nốt kết ở bar 3 sang F (phím 8, dây 5), đếm đủ bốn phách qua bar thứ tư để trống và vào lại đúng phách 1 của Am.',
  ],
};
