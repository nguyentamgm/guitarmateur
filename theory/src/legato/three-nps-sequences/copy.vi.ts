import type { LegatoCopy } from '../types';

export const vi: LegatoCopy = {
  title: 'Legato sequence nhóm 3 và nhóm 4',
  summary:
    'Bỏ thói quen chạy scale thẳng: chơi thế đàn theo nhóm 3 và nhóm 4, đổi dây giữa nhóm, và chỉ gảy khi câu sang dây mới.',
  howItWorks: [
    'Sequence chơi các nốt của thế theo các nhóm chồng lên nhau: 1-2-3, 2-3-4, 3-4-5… hoặc 1-2-3-4, 2-3-4-5… Mỗi nhóm bắt đầu cao hơn nhóm trước một nốt, nên câu luôn lùi lại một bước trước khi đi tiếp.',
    [
      'Luật gảy: chỉ gảy nốt đầu trên một dây mới. Mọi nốt khác, kể cả bước lùi trên cùng dây, là hammer-on hoặc pull-off.',
      'Vì nhóm nốt không khớp với ba nốt trên mỗi dây, lần gảy rơi vào chỗ khác nhau trong mỗi nhóm.',
      'Ở mức 3, dây mới khi đi lên là hammer-on from nowhere: ngón tay đập xuống dây mới mà không gảy. Tay phải chỉ gảy khi câu xuống một dây thấp hơn.',
    ],
    'Hammer-on from nowhere cần ngón tay chắc và nhanh, ngay sát phím, và tay trái phải mute các dây còn lại, vì không còn gì khác chặn chúng ngân.',
  ],
  levels: [
    'Nhóm 3 theo triplet: mỗi phách một nhóm, nên nhóm nào cũng bắt đầu đúng phách.',
    'Nhóm 4 theo móc kép, đi lên hoặc đi xuống: lại mỗi phách một nhóm, giờ là bốn nốt mỗi phách.',
    'Nhóm 3 theo móc kép, đi xuống: ba trên bốn, nên các nhóm dịch qua phách. Dây mới khi đi lên là hammer-on from nowhere.',
  ],
  fretboardNote: 'Thế 1 của natural minor. Sequence đi qua cả 18 nốt, từ dây 6 tới dây 1.',
  patternNote: 'Lần gảy có đánh dấu. Ở mức 3, một chữ "h" không có dấu gảy trên dây mới là hammer-on from nowhere.',
  backingNote: 'Nhịp rock trên i – ♭VI – ♭VII – i. Đổi giọng để dời thế đàn.',
};
