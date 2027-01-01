import type { SessionCopy } from '../types';

const listening = {
  ask: 'Các power chord vừa rồi được chơi kiểu nào?',
  answers: { muted: 'Palm mute', open: 'Để ngân' },
  right: 'Đúng. {answer} ở giọng {detail}.',
  wrong: 'Đó là {answer} ở giọng {detail}. Nghe so sánh: {other} trước, rồi {answer}.',
};

export const vi: SessionCopy = {
  title: 'Power chord và palm mute',
  summary: 'Chơi riff ba hợp âm với tiếng chug ngắn, rõ cao độ, rồi nghỉ ở phách 4.',
  goal: 'Chơi riff power chord có palm mute ở giọng E, A và G, với một phách nghỉ trọn vẹn.',
  needs: 'Một cây guitar lên dây chuẩn. Khoảng 15–20 phút.',
  recap: ['Trong nhịp 4/4, mỗi bar có bốn phách.', 'Hai nốt móc đơn vừa một phách.'],
  parts: {
    listen: {
      title: 'Nghe',
      body: [
        'Chơi power chord E5 với dây 6 buông và phím 2 dây 5. Chỉ gảy dây 6 và dây 5 hai lần theo “1 và” rồi để dây ngân. Chơi lại hai nốt móc đơn đó, lần này đặt nhẹ cạnh bàn tay gảy lên dây ngay chỗ dây chạm bridge. Lắng nghe tiếng ngắn hơn mà vẫn rõ cao độ; nếu tiếng bị đục và mất cao độ, dịch tay sát về phía bridge hơn hoặc chạm nhẹ hơn.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Power chord chỉ dùng root (1) và bậc 5 (cách 7 nửa cung)—cao hơn hai phím ở dây kế trên. Nhờ đó E5 nằm ở dây 6 buông và phím 2 dây 5, còn A5 nằm ở phím 5 dây 6 và phím 7 dây 5 (có thể thêm A quãng 8 ở phím 7 dây 4). Vì không có bậc 3, cùng một shape hợp với cả bài giọng trưởng lẫn giọng thứ và vẫn rõ ràng khi dùng distortion.',
        'Palm mute dùng cạnh bàn tay gảy chạm nhẹ lên dây ngay tại bridge để rút ngắn độ ngân thành tiếng chug gọn, rõ cao độ. Dấu lặng thì khác: tắt hẳn tiếng cả hai dây để không còn âm thanh nào vang lên.',
      ],
    },
    play: {
      title: 'Chơi',
      body: [
        'Tập chậm riff E5–G5–A5 trên đàn và đếm thành tiếng “1 và 2 và 3 và 4 và”: gảy E5 (dây 6 buông, phím 2 dây 5) hai lần ở “1 và”, G5 (phím 3 và phím 5) hai lần ở “2 và”, và A5 (phím 5 và phím 7) hai lần ở “3 và”.',
        'Ngay khi vào “4”, đặt nhẹ bàn tay gảy lên dây 6 và dây 5 để tắt tiếng dứt khoát, rồi đếm trọn “4 và” trong im lặng hoàn toàn. Giữ cho tiếng chug có palm mute ở phách 1–3 rõ cao độ và khác hẳn cả một phách nghỉ đó.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Nghe riff, gọi tên kiểu gảy là palm mute hay để ngân, rồi chơi lại trên đàn trước khi bấm Tiếp theo. Bắt đầu ở giọng E và chơi gọn hai bar liên tiếp với tiếng chug rõ và phách 4 im tiếng ở mỗi bar.',
        'Đổi bài nghe sang giọng A (xuất phát từ phím 5 dây 6: các phím 5, 8 và 10) và giọng G (xuất phát từ phím 3: các phím 3, 6 và 8), rồi thử Tất cả. Từ bất kỳ root nào, tiến ba phím tới hợp âm thứ hai và thêm hai phím tới hợp âm thứ ba, giữ phách 4 im tiếng đều nhau ở mọi giọng.',
      ],
    },
  },
  blocks: {
    sound: {
      ...listening,
      intro:
        'Giữ Giọng ở E. Nghe thử Palm mute và Để ngân ở mục Nghe mẫu trước rồi bấm Bắt đầu. Cả hai kiểu đều chơi E5, G5 và A5 với phách 4 im tiếng; để ý xem từng cặp nốt ngắt nhanh tới mức nào. Đặt mục tiêu đúng ít nhất 6/8 câu ngay lần đầu.',
    },
    power: {
      intro:
        'Sơ đồ mở sẵn A5 với 3 nốt. Bấm phím 0 (dây buông) trên dây 6 để dời shape sang E5. Đổi giữa 2: 1 5 và 3: 1 5 8 rồi bấm Phát để nghe thêm nốt quãng 8 phía trên, sau đó thử Dưới quãng 3 trưởng và Dưới quãng 3 thứ để nghe cùng một power chord đi được với cả hai.',
    },
    mute: {
      intro:
        'Bấm Phát ở riff hai bar giọng E này (hạ Tempo nếu 112 BPM hơi nhanh) rồi đổi Palm mute giữa Bật và Tắt. Nhìn các khối PM trên lưới nhịp và nghe tiếng chug ngắn tương phản với các hợp âm để ngân.',
    },
    riff: {
      intro:
        'Giữ Giọng ở E và Cách gảy ở Palm mute rồi bấm Phát (tập chậm riêng trên đàn trước nếu 96 BPM hơi nhanh). Chuyển sang Để ngân một lần để nghe sự khác biệt, rồi lặp gọn bốn bar liên tiếp trước khi đổi Giọng sang A và G.',
      grid: 'Riff power chord theo móc đơn, có dấu lặng ở phách 4',
      rest: 'Dấu lặng',
      articulation: 'Cách gảy',
      muted: 'Palm mute',
      open: 'Để ngân',
    },
    backing: {
      intro:
        'Dừng riff phía trên, hạ Tempo nếu cần, rồi bấm Phát ở backing giọng E thứ (Em–Em–G–Am). Chơi power chord tương ứng với từng bar—E5 ở bar 1–2, G5 ở bar 3, A5 ở bar 4—palm mute theo móc đơn ở phách 1–3 và nghỉ ở phách 4 trong khi backing vẫn tiếp tục chug. Đặt mục tiêu chơi gọn hai vòng bốn bar, rồi đổi Giọng sang A, G hoặc D.',
    },
    echo: {
      ...listening,
      intro:
        'Bắt đầu với Giọng ở E, gõ chân đủ bốn phách khi nghe và chơi lại từng riff trên đàn trước khi bấm Tiếp theo. Đặt mục tiêu đúng 7 hoặc 8/8 câu ngay lần đầu, rồi làm thêm một vòng ở A, G hoặc Tất cả.',
    },
  },
  check: [
    {
      question: 'Power chord hai nốt gồm những nốt nào?',
      options: ['Root và bậc 3', 'Root và bậc 5', 'Bậc 3 và bậc 5'],
      why: 'Power chord ghép root (1) và bậc 5 (5), không có bậc 3. Shape ba nốt thêm root ở quãng 8 cao hơn (8).',
    },
    {
      question: 'Cạnh bàn tay gảy chạm ở đâu để palm mute nghe rõ?',
      options: ['Trên các phím', 'Giữa đoạn dây', 'Chạm nhẹ gần bridge'],
      why: 'Chạm nhẹ gần bridge làm tiếng ngắn đi mà vẫn rõ cao độ.',
    },
    {
      question: 'Điều gì giữ nguyên khi dời riff từ giọng E sang A?',
      options: [
        'Hai nốt móc đơn ở mỗi phách 1–3 và một dấu lặng ở phách 4',
        'Phím xuất phát',
        'Tên của cả ba hợp âm',
      ],
      why: 'Dời shape và giữ nguyên cách đếm cùng vị trí phách nghỉ.',
    },
  ],
  canDo: [
    'Tôi nghe phân biệt được power chord chơi palm mute và để ngân.',
    'Tôi chơi được E5 có palm mute với tiếng ngắn và cao độ vẫn rõ.',
    'Tôi chơi được riff ở giọng E, A và G, nghỉ gọn ở phách 4 rồi vào lại đúng nhịp cả khi tự lặp lẫn theo backing.',
  ],
};
