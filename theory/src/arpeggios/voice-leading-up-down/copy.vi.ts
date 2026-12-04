import type { ArpeggioCopy } from '../types';

export const vi: ArpeggioCopy = {
  title: 'Đảo chiều khi đổi hợp âm (voice leading lên–xuống)',
  summary:
    'Nối vòng I – IV – V – I gọn trong một vùng 4 phím mà không nhảy về root ở dây thấp: đi lên ở hợp âm trước rồi đổi chiều đi xuống ngay từ nốt gần nhất của hợp âm kế tiếp.',
  howItWorks: [
    'Nếu mỗi lần qua vạch bar lại nhảy về root ở dây thấp nhất, vòng hợp âm sẽ bị ngắt quãng và tay trái phải nhảy liên tục.',
    'Thay vào đó, giữ tay trong cùng vùng 4 phím (phím 2–5 ở giọng G trưởng, chọn qua closestPath()) rồi đảo chiều tại vạch bar: đi lên ở bar 1 và quay đầu đi xuống ngay từ nốt gần nhất của bar 2.',
    'Ở vòng 4 bar I – IV – V – I, G → C giữ nguyên G (dây 4 phím 5), C → D đi xuống nửa cung (G → F♯) và D → G đi lên nửa cung (F♯ → G); riêng cặp 2 hợp âm V → I nối nhau ngay tại nốt D chung (dây 2 phím 3).',
  ],
  variants: {
    flow: 'I – IV – V – I (G–C–D–G)',
    'i-iv': 'I → IV · G → C',
    'iv-v': 'IV → V · C → D',
    'v-i': 'V → I · D → G',
  },
  fretboardNote:
    'Trong vùng phím 2–5, chuyển giữa vòng 4 bar và từng cặp 2 hợp âm nối tiếp. Vòng nét đứt (1) đánh dấu nốt kết thúc bar 1, còn chấm vàng cam (2) đánh dấu nốt bắt đầu gần nhất ở bar 2 (1→2 khi trùng một vị trí).',
  patternNote:
    'Mỗi bar 4 nốt đen qua vòng I – IV – V – I (hoặc 2 bar cho từng cặp đổi hợp âm). Đổi giữa Lên → xuống và Xuống → lên để tập đảo chiều qua vạch bar và chỉnh tempo.',
  backingNote:
    'Bật vòng hợp âm I – IV – V – I trên backing ở giọng G, C hoặc D và tập nối các hợp âm mượt trong một vùng 4 phím mà không nhảy về root thấp.',
};
