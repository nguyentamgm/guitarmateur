import type { SessionCopy } from '../types';

export const vi: SessionCopy = {
  title: 'Dò hợp âm một bài hát mới',
  summary:
    'Dò hợp âm của bất kỳ bài hát nào bằng quy trình 5 bước, và thử sức với ba giai điệu.',
  goal: 'Sau buổi học này bạn có một quy trình năm bước để tìm hợp âm của một bài hát bạn chưa từng chơi, và đã áp dụng nó trên ba giai điệu.',
  needs: 'Một cây đàn guitar đã lên dây chuẩn. Khoảng 15 phút.',
  recap: [
    'Root là nơi bài hát dừng nghỉ.',
    'I nghe như về nhà, V kéo về nhà, IV đi ra xa, vi là hợp âm thứ.',
    'Các số La Mã giữ nguyên khi đổi giọng.',
  ],
  parts: {
    listen: {
      title: 'Quy trình',
      body: [
        '1. Tìm root. Ngân nga nốt dừng nghỉ ở cuối câu, rồi tìm đúng nốt đó trên dây 6 để biết tên giọng.',
        '2. Trưởng hay thứ? Quạt hợp âm trưởng trên root đó, rồi quạt hợp âm thứ. Chọn hợp âm nghe như về nhà.',
        '3. Đếm phách. Gõ đều từ mỗi phách mạnh 1 để xem mỗi bar có 3 hay 4 phách.',
        '4. Ghép hợp âm ở chỗ đổi. Đánh dấu chỗ hợp âm đổi, rồi thử I, V, IV, vi theo nốt ở phách mạnh (nếu vẫn chỏi, thử hợp âm ngoài giọng: ♭VII, iv, III7).',
        '5. Chỉnh cho vừa giọng hát. Quá cao hay quá thấp? Giữ nguyên số La Mã rồi đổi giọng, hoặc kẹp capo.',
      ],
    },
    understand: {
      title: 'Hiểu',
      body: [
        'Khi đã ghi bài hát thành số La Mã, bạn có thể chuyển sang giọng khác mà không phải dò lại từ đầu.',
        'Bên dưới là hai bảng cho bước 5: bảng hợp âm cho biết I, V, vi và IV ở năm giọng, còn bảng capo cho biết bộ open chord giọng G sẽ vang thành giọng nào khi kẹp capo ở phím 1–5.',
      ],
    },
    play: {
      title: 'Chơi đàn',
      body: [
        'Khởi động bằng cách đọc I–V–vi–IV chỉ từ số La Mã, không hiện tên hợp âm trên lưới bar. Liếc lại bảng ở phần trên nếu bạn quên một hợp âm.',
        'Bắt đầu ở giọng G (toàn bộ là open chord), rồi đổi Giọng sang D, A và C. Hạ Tempo nếu các hợp âm chặn (Bm ở giọng D, F♯m ở giọng A, hay F phím 1 ở giọng C) làm bạn chuyển tay chậm.',
      ],
    },
    challenge: {
      title: 'Thử thách',
      body: [
        'Ba giai điệu 8 bar ở nhịp 4/4, mỗi bar hai ô (phách 1 và phách 3), bắt đầu với các ô trống. Ở mỗi bài, bấm Nghe giai điệu trước, ngân nga nốt dừng nghỉ, rồi điền I, IV, V hoặc vi vào từng ô.',
        'Bấm Phát để nghe thử hợp âm bạn chọn cùng giai điệu trước khi bấm Kiểm tra. Khi cả 16 ô đều đúng, đổi Giọng sang D hoặc A rồi bấm Phát lại—số La Mã giữ nguyên mà vẫn khớp. Xong ba bài này, hãy thử năm bước trên một bài hát bạn thích ngoài màn hình.',
      ],
    },
  },
  blocks: {
    keys: {
      intro:
        'Bấm Phát ở từng hàng giọng để nghe I–V–vi–IV ở giọng đó, rồi bấm Dừng hoặc so với hàng khác. Dùng bảng capo bên dưới để chơi các giọng như A (capo phím 2) hay C (capo phím 5) bằng bộ open chord giọng G.',
      caption:
        'Mỗi hàng đều đi cùng vòng I–V–vi–IV, chỉ khác cao độ. Các giọng D, A, C và F đều có ít nhất một hợp âm chặn—hoặc bạn có thể kẹp capo để giữ bộ open chord giọng G.',
    },
    review: {
      intro:
        'Bấm Phát, chờ một bar đếm vào 1 2 3 4, rồi quạt D-D-D-DU theo vòng I–V–vi–IV. Nhắm chơi sạch hai vòng liên tiếp ở giọng G, rồi đổi Giọng sang D, A và C.',
    },
    one: {
      intro:
        'Giai điệu 1 (8 bar): bấm Nghe giai điệu và nghe xem hai bar trọn nào tách khỏi I rồi quay về. Điền các ô, nghe thử bằng Phát, bấm Kiểm tra, rồi đổi Giọng sang D hoặc A.',
      ask: 'Chọn một hợp âm cho mỗi ô',
      result:
        '{right} / {total} ô đúng. Bấm vào ô có dấu ✗ để thử hợp âm khác rồi bấm Phát, hoặc bấm Mở đáp án.',
      allRight:
        'Đúng cả 16 ô: London Bridge chỉ dùng I và V. Đổi Giọng sang D hoặc A rồi bấm Phát để nghe cùng số La Mã vẫn khớp.',
    },
    two: {
      intro:
        'Giai điệu 2 (8 bar): bấm Nghe giai điệu và nghe những chỗ chuyển nửa bar ở phách 3 (ô thứ hai) cuối mỗi dòng. Điền các ô, nghe thử bằng Phát rồi bấm Kiểm tra.',
      ask: 'Chọn một hợp âm cho mỗi ô',
      result:
        '{right} / {total} ô đúng. Bấm vào ô có dấu ✗ để thử hợp âm khác rồi bấm Phát, hoặc bấm Mở đáp án.',
      allRight:
        'Đúng cả 16 ô: Ode to Joy dùng I và V, với chỗ đổi ở phách 3 tại bar 4 và bar 8.',
    },
    three: {
      intro:
        'Giai điệu 3 (8 bar): bấm Nghe giai điệu và nghe xem bài ở trên I bao lâu, lúc nào hợp âm thứ ba xuất hiện ở dòng hai, và bar nào tách hợp âm ở phách 3. Điền các ô, nghe thử bằng Phát rồi bấm Kiểm tra.',
      ask: 'Chọn một hợp âm cho mỗi ô',
      result:
        '{right} / {total} ô đúng. Bấm vào ô có dấu ✗ để thử hợp âm khác rồi bấm Phát, hoặc bấm Mở đáp án.',
      allRight:
        'Đúng cả 16 ô: Jingle Bells dùng I, IV và V. Đổi Giọng sang D hoặc A rồi bấm Phát để nghe cùng số La Mã vẫn khớp.',
    },
  },
  check: [
    {
      question: 'Điều đầu tiên cần tìm ở một bài hát mới là…',
      options: [
        'Kiểu quạt nhanh nhất',
        'Root của bài (nốt bài hát dừng nghỉ)',
        'Một hợp âm ngoài giọng như ♭VII',
      ],
      why: 'Ngân nga nốt dừng nghỉ ở cuối câu rồi tìm trên dây 6 sẽ cho bạn root và tên giọng.',
    },
    {
      question: 'Khi hợp âm chuyển, bạn nên thử hợp âm nào đầu tiên?',
      options: ['I', 'vi', '♭VII'],
      why: 'Thử hợp âm I trước vì nó nghe như về nhà; nếu nghe chỏi, thử tiếp V, rồi IV, rồi vi.',
    },
    {
      question: 'Nếu bài hát quá cao so với người hát, bạn…',
      options: [
        'đổi time signature sang 3/4.',
        'chỉ chơi các hợp âm thứ.',
        'giữ nguyên số La Mã rồi đổi giọng, hoặc kẹp capo.',
      ],
      why: 'Các số La Mã giữ nguyên ở mọi giọng: chuyển sang root thấp hơn hoặc chỉnh vị trí capo.',
    },
  ],
  canDo: [
    'Tôi có thể nêu lại năm bước của quy trình mà không cần nhìn.',
    'Tôi đã tìm đúng cả 16 ô cho cả ba giai điệu và kiểm tra lại ở giọng khác.',
    'Tôi đã chọn một bài hát của riêng mình và bắt đầu dò hợp âm theo năm bước.',
  ],
};
