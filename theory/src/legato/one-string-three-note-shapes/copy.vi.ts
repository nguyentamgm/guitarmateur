import type { LegatoCopy } from '../types';

export const vi: LegatoCopy = {
  title: 'Đi scale trên một dây bằng cụm 3 nốt',
  summary:
    'Đi natural minor scale lên dọc một dây theo từng cụm 3 nốt. Shape dưới tay đổi liên tục: cung–nửa cung, nửa cung–cung, cung–cung.',
  howItWorks: [
    'Lấy 3 nốt liền nhau của scale trên một dây: gảy nốt đầu, hammer-on hai nốt sau. Rồi dời cụm lên một nốt và làm lại. Khoảng cách phím đổi khi cụm dời đi, nên tay phải đổi shape mà không được dừng.',
    [
      'Cung–nửa cung (2 + 1 phím): ngón 1-3-4. Ở A minor là A–B–C.',
      'Nửa cung–cung (1 + 2 phím): ngón 1-2-4. B–C–D.',
      'Cung–cung (2 + 2 phím): ngón 1-2-4, giãn tay qua 5 phím. C–D–E.',
    ],
    'Mỗi cụm mới được gảy đúng phách: tay trái nhảy tới trong lúc tay phải gảy, rồi hammer-on theo sau. Khi đi xuống, gảy nốt cao nhất rồi pull-off hai lần.',
    'Cần nghe ba nốt đều nhau cho mỗi lần gảy, không phải nốt đầu to và hai nốt sau yếu. Giữ các dây khác im: tì nhẹ cạnh bàn tay phải lên các dây trầm hơn (dây dày hơn), và để ngón 1 nằm nhẹ ngang các dây mảnh hơn.',
  ],
  levels: [
    'Triplet trên dây 1: mỗi bar một shape, đi lên bằng hai hammer-on và đi xuống bằng hai pull-off.',
    'Triplet trên dây 1: cụm dịch lên một nốt mỗi phách trong một bar, rồi đi xuống lại. Tay chuyển thế ngay trên phách.',
    'Móc kép trên dây 3: 1-2-3-2 (h–h–p) trên mỗi cụm, dịch một nốt mỗi phách, lên một quãng 8 rồi xuống. Mute dây 1–2 và 4–6.',
  ],
  fretboardNote:
    'Mọi nốt mà câu dùng trên dây của nó. Đổi sang Ngón tay: nốt giữa của cụm chuyển giữa ngón 2 và ngón 3 khi shape đổi.',
  patternNote:
    'Mỗi phách bắt đầu bằng một lần gảy (dấu trên số); phần còn lại của phách là hammer-on và pull-off. Tăng tốc dừng ở tempo mục tiêu.',
  backingNote:
    'Chơi trên i – ♭VI – ♭VII – i (Am – F – G – Am ở giọng A). Đổi giọng để dời mọi cụm cùng lúc.',
};
