import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Legato và slide',
  summary: 'Nghe cách tay bấm nối hai nốt và tập chơi theo các ký hiệu kỹ thuật trên tab.',
  goal: 'Đọc tab để chơi hammer-on, pull-off và slide, mỗi cặp nốt chỉ gảy một lần.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: [
    'Dòng trên cùng của tab là dây 1, dây mảnh nhất.',
    'Trong box 1 của A minor pentatonic, A và C nằm ở phím 5 và 8 trên dây đó.',
  ],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Hai nốt trên cùng một dây có thể nối với nhau theo ba cách, đi lên hoặc đi xuống. Gảy riêng hai nốt tạo tiếng gảy mới ở nốt thứ hai. Legato (hammer-on khi đi lên, pull-off khi đi xuống) đổi cao độ gọn sang nốt thứ hai mà không gảy lại. Slide cho bạn nghe cao độ lướt qua khoảng giữa hai phím.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Trên dây 1, đặt ngón trỏ ở phím 5 và gảy riêng phím 5 rồi phím 8 trước. Sau đó thử 5h8: gảy phím 5 một lần rồi đập ngón út dứt khoát sát thanh phím 8 để nốt thứ hai vang lên. Đây là hammer-on, ký hiệu h.',
        'Với 8p5, đặt sẵn ngón trỏ ở phím 5 trước khi dùng ngón út bấm và gảy phím 8. Khi thả ngón út, kéo nhẹ ngón hướng xuống ngang qua dây — đừng chỉ nhấc thẳng lên — để phím 5 kêu rõ. Đây là pull-off, ký hiệu p.',
        'Với slide (ký hiệu /), giữ ngón trỏ ở phím 5, gảy một lần rồi giữ lực bấm đều khi lướt ngón lên phím 8. Giữ nốt ở phím 8 và thêm vibrato nhỏ, đều như buổi trước, ký hiệu ~.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Bấm Phát trên backing giọng A thứ ở 80 BPM (kéo Tempo chậm lại nếu thấy vội). Ở bar 1 trên Am, chơi trên dây 1: gảy phím 5 vào phách 1, hammer-on lên phím 8 vào phách 2, gảy phím 8 vào phách 3 và pull-off về phím 5 vào phách 4. Để trống bar 2 để nghe.',
        'Khi tới Dm ở bar 3, gảy phím 5 vào phách 1, slide lên phím 8 vào phách 2, rồi giữ nốt và thêm vibrato nhỏ qua phách 3 và 4. Dùng bar 4 để nghỉ và đặt ngón trỏ về lại phím 5. Khi đã chơi sạch hai vòng 4 bar liên tiếp, thử đổi sang giọng D hoặc G.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Giờ hãy ghép liền cả hai nửa, không nghỉ một bar ở giữa. Bấm Phát câu trên tab để nghe câu 2 bar, tập chậm trên đàn rồi chơi theo cho tới khi được hai lượt sạch tiếng liên tiếp: mỗi cặp chỉ gảy một lần, nốt thứ hai kêu rõ, và slide mượt tới phím 8 rồi mới thêm vibrato.',
      ],
    },
  },
  blocks: {
    articulation: {
      intro:
        'Dùng Nghe mẫu trước để so cả ba kiểu trên cùng hai nốt, rồi bấm Bắt đầu cho lượt 8 câu. Đặt mục tiêu đúng từ 6 câu trở lên ngay lần thử đầu.',
      ask: 'Hai nốt vừa rồi được chơi bằng cách nào?',
      answers: { picked: 'Gảy riêng hai nốt', legato: 'Hammer-on hoặc pull-off', slide: 'Slide' },
      right: 'Đúng. {answer}.',
      wrong: 'Đáp án là {answer}. Nghe lại cùng cặp nốt ở tốc độ chậm hơn.',
    },
    techniques: {
      intro:
        'Giữ Giọng ở A. Hammer-on đã được chọn sẵn: bấm Phát để nghe 5h7 trên dây 3 và nhìn đường cao độ nhảy thẳng lên. Thử tiếp Pull-off (7p5, nhảy thẳng xuống), Slide (5/7 trên dây 4, dốc nối liền) và Vibrato (7~, sóng đều). Nếu 5h8 trên dây 1 còn hơi căng tay, bạn có thể khởi động bằng 5h7 và 7p5 trên dây 3 với ngón trỏ và ngón áp út.',
    },
    backing: {
      intro:
        'Nhìn bar đang sáng để bắt nhịp chuyển sang hợp âm iv ở bar 3. Giữ đúng hai phím của box 1 trên dây 1 ở mỗi giọng: phím 5 và 8 ở A, 3 và 6 ở G, hoặc 10 và 13 ở D.',
    },
    tab: {
      intro:
        'Cả sáu nốt đều ở dây 1: 5h8 và 8p5 ở bar 1, rồi nối thẳng sang 5/8~ ở bar 2. Bấm vào từng số trên tab để nghe cao độ, hoặc bấm Phát câu trên tab để nghe cả câu.',
      label: 'Tab cho câu hammer-on, pull-off và slide',
      play: 'Phát câu trên tab',
    },
    echo: {
      intro:
        'Để luyện tai thêm, bấm Bắt đầu để nghe một câu 3 nốt trong box 1 của A minor pentatonic. Nốt đầu đã được đánh dấu sẵn trên cần đàn; bấm hai nốt còn lại để hoàn thành câu, rồi chơi trên đàn và nối hai nốt cùng dây bằng hammer-on, pull-off hoặc slide.',
      ask: 'Bạn tìm được các nốt còn lại trong box 1 không?',
      right: 'Đúng nốt rồi. Chọn tiếp, hoặc bấm Tiếp theo khi đã hết câu.',
      higher: 'Nghe và tìm một nốt cao hơn.',
      lower: 'Nghe và tìm một nốt thấp hơn.',
      done: 'Bạn đã chơi lại bốn câu. Thử chơi một câu trên đàn và nối hai nốt nằm trên cùng một dây.',
    },
  },
  check: [
    {
      question: 'Ký hiệu 5h8 chỉ cách chơi nào trên cùng một dây?',
      options: [
        'Gảy riêng ở cả hai phím',
        'Gảy phím 5 rồi hammer-on tới phím 8',
        'Gảy phím 8 rồi pull-off về phím 5',
      ],
      why: 'Số đầu là phím bạn gảy. Ký hiệu h báo tay bấm sẽ làm nốt thứ hai vang lên.',
    },
    {
      question: 'Cần chuẩn bị gì trước khi chơi 8p5?',
      options: [
        'Nhấc cả hai ngón',
        'Di chuyển ngón dọc cần đàn',
        'Giữ phím 5 trong lúc gảy phím 8',
      ],
      why: 'Phím thấp đã được giữ sẵn để vang lên khi ngón kia rời phím 8.',
    },
    {
      question: 'Cao độ thay đổi thế nào trong một cú slide?',
      options: [
        'Đi qua các cao độ giữa hai phím',
        'Nhảy thẳng tới cao độ thứ hai',
        'Dao động quanh cao độ ban đầu',
      ],
      why: 'Ngón tay vẫn ép dây nên cao độ thay đổi khi ngón di chuyển.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được hai lần gảy rời, hammer-on hoặc pull-off, và slide.',
    'Tôi chơi được 5h8, 8p5 và 5/8~ trên dây 1, mỗi cặp chỉ gảy một lần và nghe rõ cả hai nốt.',
  ],
};
