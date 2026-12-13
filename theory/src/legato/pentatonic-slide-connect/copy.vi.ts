import type { LegatoCopy } from '../types';

export const vi: LegatoCopy = {
  title: 'Nối box 1 và box 2 bằng slide và legato',
  summary:
    'Đổi box giữa câu mà không ngắt tiếng: một ngón slide từ nốt cao của box này sang box kế tiếp, rồi hammer-on và pull-off nối câu tiếp trong shape mới.',
  howItWorks: [
    'Hai box cạnh nhau có chung nốt: nốt cao trên một dây của box 1 là nốt thấp trên cùng dây đó của box 2. Một cú slide từ nốt đó lên nốt kế của scale đưa cả bàn tay sang box mới trong một lần.',
    [
      'Ngón slide là ngón đang nằm trên dây. Ở box 1 thường là ngón 3; nó tới nơi thành ngón 3 của box 2, nên các ngón còn lại tự rơi đúng vào box mới.',
      'Giữ lực bấm trong lúc ngón di chuyển, và dừng đúng phím mới: slide dừng sớm sẽ nghe non.',
      'Khi quay về, gảy nốt cao của box 2 rồi slide xuống bằng chính ngón đó về box 1.',
    ],
    'Cần nghe gì: cú slide liền một mạch với các nốt xung quanh, âm lượng trước và sau như nhau. Nếu câu bị đứt là tay đang nhấc lên; nếu nghe non là ngón dừng sớm.',
    'Mức 3 bắt đầu từ box 5 nằm dưới box 1, nên câu đi qua ba box với hai cú slide mỗi chiều. Nhóm 3 nốt triplet giữ các cú slide ở những chỗ khác nhau trong phách.',
  ],
  levels: [
    'Móc đơn đi lên box 1, slide sang box 2 trên dây 3 rồi lên root trên dây 2. Thẳng hoặc shuffle.',
    'Triplet sang box 2 rồi quay về: slide / khi lên và \\ khi xuống, kết bằng pull-off về root trên dây 6.',
    'Triplet từ box 5 qua box 1 sang box 2 rồi quay về: mỗi chiều hai cú slide, đáp root trên dây 6.',
  ],
  fretboardNote:
    'Các box mà câu đi qua, mỗi box một khung. Đổi sang Ngón tay: ngón slide giữ nguyên số của nó trong box mới.',
  patternNote: '/ và \\ là slide, không gảy lại. Mọi nốt được gảy khác là nốt đầu trên một dây mới.',
  backingNote:
    'Groove rock trên i – ♭VII – ♭VI – ♭VII. Đổi giọng để dời mọi box dọc cần đàn: các cú slide vẫn nằm trên cùng dây.',
};
