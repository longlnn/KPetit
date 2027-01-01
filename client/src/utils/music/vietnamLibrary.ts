import type { BuguSong } from './buguLibrary';

/**
 * Kho nhạc Việt Nam (V-Pop & Nhạc phim OST) tích hợp sẵn cho KPetit.
 *
 * Dùng chung định dạng ký hiệu Bugu Tunes v3 (1–7 = Do–Ti, 1' = Do cao cho gạch âm nhạc,
 * (15) = 2 gạch đồng thời, [..] = chia đều phách, - = ngân, 0 = nghỉ, | = vạch nhịp).
 * Dữ liệu được đóng gói sẵn trong ứng dụng nên mở tức thì kể cả khi không có mạng.
 */
export const VIETNAM_SONGS: readonly BuguSong[] = [
  {
    id: 'vn-noi-nay-co-anh',
    title: 'Nơi Này Có Anh',
    subtitle: 'Sơn Tùng M-TP',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 106,
    tags: ['V-Pop', 'Nhạc trẻ', 'Sơn Tùng M-TP'],
    notes: 'Đoạn phiên khúc và điệp khúc tươi sáng, chuyển chuẩn về 7 phím sáo A–L.',
    sheet: `
6 5 6 1 | 2 3 [32] 1 | 7 7 1 1 | - - 0 0 |
6 5 6 1 | 2 3 [32] 2 | 7 7 1 1 | - - 0 0 |
[17] [56] [12] 0 | [77] 1 2 5 | [17] 6 3 3 | [62] 2 1 1 |
[34] 5 - 0 | [34] 5 - 0 | [34] 5 5 3 | 6 5 - 0 |
[45] 3 2 [12] | - - 0 5 | [32] [12] [12] [35] | 3 - - 0 |
[34] 5 - 0 | [34] 5 - 0 | [34] 5 5 3 | 6 5 - 0 |
[45] 3 2 [12] | - - 0 5 | [32] 1 2 - | [33] [35] [32] 1 |
`,
  },
  {
    id: 'vn-lac-troi',
    title: 'Lạc Trôi',
    subtitle: 'Sơn Tùng M-TP',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 108,
    tags: ['V-Pop', 'Cổ phong', 'Sơn Tùng M-TP'],
    notes: 'Giai điệu ngũ cung cổ phong rất hợp tiếng sáo trúc trong game.',
    sheet: `
[35] 6 6 - | [65] 6 [23] - | [23] 5 [32] 0 | [23] 7 [53] - |
[66] [56] [23] 2 | 5 [45] [32] 2 | [12] 7 - 0 | [53] [35] 5 [17] |
6 5 6 - | [23] 5 6 5 | [32] [32] [12] - | [32] [12] - 0 |
[35] 6 6 - | [33] [22] [12] 7 | 1 7 6 - |
[23] 5 3 6 | [33] [32] [23] 3 | [23] 6 5 5 | [33] [32] 2 - |
[22] [12] [12] [36] | - 0 [21] [23] | 6 - - 0 |
`,
  },
  {
    id: 'vn-chac-ai-do-se-ve',
    title: 'Chắc Ai Đó Sẽ Về',
    subtitle: 'Sơn Tùng M-TP · OST Chàng Trai Năm Ấy',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 78,
    tags: ['V-Pop', 'OST', 'Ballad', 'Sơn Tùng M-TP'],
    notes: 'Nhạc phim Chàng Trai Năm Ấy, nhịp chậm giàu cảm xúc.',
    sheet: `
[32] 3 5 0 | [32] 3 5 0 | 6 6 [66] [54] | 5 - - 0 |
[35] [66] [67] 0 | [76] [77] 1 1 | [67] [11] 1 0 | [17] 6 5 - |
[33] 3 5 - | [32] [22] 5 - | [32] [11] [11] [23] | [77] [17] - 0 |
[65] [66] [12] 0 | [76] [55] [71] - | [23] [44] 4 [53] | [23] [32] - 0 |
[33] 3 5 - | [32] [22] 5 - | [35] [66] [66] [52] | [35] [55] - 0 |
[32] [32] [32] [61] | [32] [32] [32] [51] | [23] [44] [44] [53] | 2 - [12] 1 |
`,
  },
  {
    id: 'vn-song-gio',
    title: 'Sóng Gió',
    subtitle: 'Jack & K-ICM',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 102,
    tags: ['V-Pop', 'Nhạc trẻ', 'Jack'],
    notes: 'Phiên khúc “Hồng trần trên đôi cánh tay” và trọn đoạn điệp khúc.',
    sheet: `
[55] 2 2 [42] | - 0 [44] 1 | 1 [21] - 0 | [45] [12] [45] 1 |
[21] [75] [75] 0 | [55] 2 2 [42] | - 0 [44] 1 | 1 [21] - 0 |
[45] [12] [45] 1 | [21] [75] [75] 0 |
[22] [12] [42] 0 | [24] [54] [21] - | [22] [12] [42] 0 | [24] [54] [21] 7 |
[71] [24] [55] [55] | 5 [54] [11] 0 | [24] [54] 2 - |
[22] [12] [42] 0 | [24] [54] [21] - | [22] [12] [42] 0 | [24] [54] [21] 7 |
[71] [24] 5 [55] | [55] [54] [11] 0 | [25] 7 - 0 |
`,
  },
  {
    id: 'vn-bac-phan',
    title: 'Bạc Phận',
    subtitle: 'Jack & K-ICM',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 100,
    tags: ['V-Pop', 'Nhạc trẻ', 'Jack'],
    notes: 'Mở đầu “Ai gieo tình này” kết hợp điệp khúc đặc trưng.',
    sheet: `
[21] 6 6 0 | [16] 5 5 0 | [45] [67] 6 6 |
[21] 6 6 0 | [16] 5 5 0 | [45] [67] 6 - |
[56] [54] [26] [12] | [45] - 0 0 | [56] [16] [65] [62] | [54] - 0 0 |
[56] [54] 2 2 | [56] [54] 3 3 | [56] [54] [33] [61] | [24] [25] - 0 |
[65] [42] [26] [24] | 5 - 0 0 | [56] [66] [56] [11] | [25] 4 - 0 |
[56] [54] 2 2 | [56] [54] 3 3 | [56] [54] [33] [66] | [12] [42] - 0 |
`,
  },
  {
    id: 'vn-hong-nhan',
    title: 'Hồng Nhan',
    subtitle: 'Jack',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 104,
    tags: ['V-Pop', 'Nhạc trẻ', 'Jack'],
    notes: 'Giai điệu bắt tai, ít nhảy quãng, rất dễ chơi mượt trên sáo.',
    sheet: `
[12] [45] 5 [45] | [42] 2 - 0 | [12] [45] 5 [45] | [42] 2 - 0 |
[12] [24] 2 0 | [12] [24] 2 0 | [12] [24] 2 0 | [12] [24] 2 0 |
[22] 2 [55] [55] | [52] 2 - 0 | [22] 2 [55] [55] | [52] 2 - 0 |
[11] [14] 2 0 | [11] [14] 2 0 | [11] [14] 2 0 | [11] [14] 2 - |
[22] 2 [55] [55] | [52] 2 - 0 | [22] 2 [55] [55] | [52] 2 - 0 |
[11] [14] 2 0 | [11] [14] 2 0 | [11] [14] 2 0 | [11] [11] [42] - |
`,
  },
  {
    id: 'vn-co-chang-trai-viet-len-cay',
    title: 'Có Chàng Trai Viết Lên Cây',
    subtitle: 'Phan Mạnh Quỳnh · OST Mắt Biếc',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 86,
    tags: ['OST', 'Mắt Biếc', 'Ballad', 'Phan Mạnh Quỳnh'],
    notes: 'Bản nhạc phim Mắt Biếc kinh điển, đầy đủ phần lời 1 và điệp khúc.',
    sheet: `
[65] 6 1 [66] | - 0 [56] [66] | 1 1 - 0 |
[65] 6 1 [66] | - 0 [56] [66] | 1 1 - 0 |
[65] [65] 6 [22] | [42] [52] - 0 | [65] [65] 6 6 | [24] - - 0 |
[13] [54] [44] [34] | - 0 [14] [44] | [34] [44] [15] [33] | [23] 7 - 0 |
[33] [23] 1 0 | [62] [44] [64] 2 | [44] [44] [45] [11] | [11] [71] 2 - |
[13] [54] [44] [34] | - 0 [14] [44] | [44] [55] [46] [33] | [23] 6 - 0 |
[33] [23] 1 0 | [72] [55] [64] 2 | [44] [44] [45] [11] | [17] [74] 4 - |
`,
  },
  {
    id: 'vn-ngay-chua-giong-bao',
    title: 'Ngày Chưa Giông Bão',
    subtitle: 'Bùi Lan Hương · OST Người Bất Tử',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 80,
    tags: ['OST', 'Ballad', 'Phan Mạnh Quỳnh'],
    notes: 'Nhạc phim Người Bất Tử, âm hưởng ma mị và sâu lắng.',
    sheet: `
[26] 6 6 [55] | 6 6 - 0 | [26] 6 6 [55] | 3 3 - 0 |
[25] [55] 2 0 | [25] [55] 2 0 | [42] [45] [56] 5 | - - 0 0 |
[26] 6 6 [55] | 6 1 6 0 | [26] 6 6 [55] | 3 3 - 0 |
[25] [55] 2 0 | [25] [55] 2 0 | [42] [45] [56] [54] | [21] [24] 5 - |
[22] [22] 4 - | [64] 3 [65] 6 | [64] 3 [56] [56] | 5 [55] [62] [44] |
[22] [22] 4 - | [64] 2 [65] 6 | [64] 3 [56] [56] | [56] [54] [22] 0 | [54] 2 - 0 |
`,
  },
  {
    id: 'vn-anh-nang-cua-anh',
    title: 'Ánh Nắng Của Anh',
    subtitle: 'Đức Phúc · OST Chờ Em Đến Ngày Mai',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 76,
    tags: ['OST', 'V-Pop', 'Ballad', 'Đức Phúc'],
    notes: 'Giai điệu ngọt ngào, nhịp chậm dễ nghe và dễ thổi.',
    sheet: `
1 5 6 6 | - 0 [67] [17] | [76] [65] [54] [56] | 6 - 0 0 |
[67] [17] [76] 6 | [55] [46] 7 7 | [76] [55] [43] 4 | [44] [56] [65] 5 |
[26] [76] [42] 1 | - - 0 0 |
[43] [11] 2 2 | - 0 [21] [55] | [67] 6 - 0 |
[43] [11] 2 2 | - 0 [23] [45] | [32] 1 - 0 |
[43] [11] 2 2 | - 0 [21] [71] | [23] 4 - 0 |
[56] [76] [16] [54] | - 0 [56] [76] | [71] 6 5 - | [55] 4 - 0 |
`,
  },
  {
    id: 'vn-hon-ca-yeu',
    title: 'Hơn Cả Yêu',
    subtitle: 'Đức Phúc',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 74,
    tags: ['V-Pop', 'Ballad', 'Đức Phúc'],
    notes: 'Bản tình ca nhẹ nhàng “Cao hơn cả núi, dài hơn cả sông”.',
    sheet: `
[33] 2 3 0 | [12] [33] 2 3 | [34] [53] [43] 1 | [54] [43] [43] 2 |
[33] 2 3 0 | [12] [33] 2 3 | [34] [53] [43] 1 | [55] [52] [21] 2 |
[16] [66] 1 7 | 6 5 - 0 | [55] [56] [54] 5 | - - 0 0 |
[33] 2 5 0 | [23] 2 3 0 | [23] 2 6 0 | [33] 2 1 0 |
[44] 4 [33] 2 | [13] 2 - 0 | [23] 2 5 0 | [23] 2 3 0 |
[23] 2 [66] [55] | 3 - 0 0 | [44] [43] [21] [64] | [33] [21] [34] 0 | [17] 1 - 0 |
`,
  },
  {
    id: 'vn-see-tinh',
    title: 'See Tình',
    subtitle: 'Hoàng Thùy Linh',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 120,
    tags: ['V-Pop', 'Dance', 'Hoàng Thùy Linh'],
    notes: 'Điệp khúc “Giây phút em gặp anh là em biết em see tình” sôi động.',
    sheet: `
[17] [67] [17] [67] | [65] - 0 0 | [17] [67] [17] [67] | [64] - 0 0 |
[17] [67] [17] [67] | [65] [44] 4 1 | [44] 2 6 0 | [44] [42] 6 0 |
[44] [42] [45] 4 | - - 0 0 |
[56] [54] [54] 2 | [25] [65] 4 1 | [11] [24] [56] [54] | [11] [24] 5 5 |
[56] [54] [54] 2 | [25] [65] [42] 1 | [11] [24] [56] [54] | [11] [24] [55] 4 |
[56] [54] [54] 2 | [25] [65] 4 1 | [11] [24] [56] [54] | [11] [24] 5 5 |
`,
  },
  {
    id: 'vn-ben-tren-tang-lau',
    title: 'Bên Trên Tầng Lầu',
    subtitle: 'Tăng Duy Tân',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 124,
    tags: ['V-Pop', 'Nhạc trẻ', 'Tăng Duy Tân'],
    notes: 'Tiết tấu cuốn hút từ phiên khúc đến điệp khúc “Vì sao em phải khóc”.',
    sheet: `
[44] 2 [66] [66] | [66] 6 4 3 | [55] 4 [55] [55] | [55] 5 4 6 |
[44] 2 [66] [66] | [66] 6 4 3 | [55] 4 [55] [54] | [55] 5 4 3 |
[65] 6 6 - | [66] [65] [65] 0 | [55] 4 [55] [54] | [55] [54] [33] [43] |
[66] [56] 6 1 | [66] [56] 5 0 | [43] [45] [43] [42] | - - 0 0 |
[23] [45] 6 - | [66] [54] 5 - | [23] [45] 6 - | [66] [66] [54] 6 |
[23] [45] 6 - | [66] [54] 5 - | [23] [45] 6 - | [66] [26] [54] 2 |
`,
  },
  {
    id: 'vn-cat-doi-noi-sau',
    title: 'Cắt Đôi Nỗi Sầu',
    subtitle: 'Tăng Duy Tân',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 126,
    tags: ['V-Pop', 'Nhạc trẻ', 'Tăng Duy Tân'],
    notes: 'Bản hit sôi động, giai điệu rõ nhịp trên sáo.',
    sheet: `
[65] 6 2 - | [66] 6 6 - | [65] 6 2 - | [61] [65] 6 3 |
[33] 3 [32] [31] | [65] 6 2 - | [66] 6 6 - | [65] 6 2 - |
[61] [65] 6 3 | [33] [33] [33] [45] |
[23] 4 - 0 | [43] 2 - 0 | [23] 4 [44] [32] | - 0 [22] 3 |
[11] [11] [16] 1 | [23] 4 - 0 | [43] 2 - 0 | [23] 4 [44] [32] |
- 0 [22] 3 | [11] [11] [23] [43] | [43] - - 0 |
`,
  },
  {
    id: 'vn-bat-tinh-yeu-len',
    title: 'Bật Tình Yêu Lên',
    subtitle: 'Hòa Minzy & Tăng Duy Tân',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 118,
    tags: ['V-Pop', 'Nhạc trẻ', 'Tăng Duy Tân', 'Hòa Minzy'],
    notes: 'Điệp khúc “Rót mật ngọt vào tai em” vui tươi, dễ chơi.',
    sheet: `
[62] [24] 5 5 | [66] [22] [45] 5 | [32] 3 [21] [34] | 4 - 0 0 |
[62] [24] 5 5 | [66] [22] [45] 5 | [32] 3 [21] [34] | 4 - 0 0 |
[66] 6 5 [55] | 5 2 - 0 | [66] 6 5 [55] | 1 3 - 0 |
[33] [23] [21] [63] | 2 - 0 0 |
[66] 6 5 [55] | 5 2 - 0 | [66] 6 5 [55] | 1 3 - 0 |
[33] [23] [21] [63] | 2 - 0 0 |
[62] [24] 5 5 | [66] [22] [45] 5 | [32] 3 [21] [34] | 4 - - 0 |
`,
  },
  {
    id: 'vn-nang-tho',
    title: 'Nàng Thơ',
    subtitle: 'Hoàng Dũng',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 80,
    tags: ['V-Pop', 'Ballad', 'Hoàng Dũng'],
    notes: 'Giai điệu nhẹ nhàng, trọn phiên khúc và điệp khúc “Em không là nàng thơ”.',
    sheet: `
5 0 [35] 1 | 7 0 [55] [36] | [55] 4 3 0 | [45] 1 - 0 |
[14] [44] 4 [55] | 2 2 - 0 | 5 0 [35] 1 | 2 [17] [71] 1 |
[11] [17] [12] [17] | [77] 1 6 0 | [11] [17] [12] [17] | [77] 1 6 0 | [56] 5 - 0 |
[54] 3 5 3 | - 0 [34] 3 | 7 [71] 2 [11] | - 0 [11] [23] |
4 - 0 5 | [54] 3 [33] [42] | - 0 [54] 3 | 5 3 - 0 |
[23] 5 [23] 1 | - 0 [43] 2 | [12] 6 1 - | 5 5 - 0 |
`,
  },
  {
    id: 'vn-thang-tu-la-loi-noi-doi',
    title: 'Tháng Tư Là Lời Nói Dối Của Em',
    subtitle: 'Hà Anh Tuấn',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 76,
    tags: ['V-Pop', 'Ballad', 'Hà Anh Tuấn'],
    notes: 'Giai điệu tự sự sâu lắng, hợp thổi sáo thư giãn.',
    sheet: `
[67] 1 7 [65] | 6 3 - 0 | [67] 1 7 [66] | [55] [23] [56] - |
[67] 1 2 [17] | 6 5 - 0 | [67] 1 7 [66] | 5 6 - 0 |
[36] [56] [36] [56] | [66] [56] 3 - | [36] [56] [36] [56] | [55] [32] 3 - |
[17] [17] [17] [17] | 6 6 5 6 |
[32] [17] 6 0 | [12] 3 5 [22] | [35] 2 3 - |
[32] [17] 6 0 | [12] 3 3 [17] | [17] 5 3 - |
[32] [17] 6 0 | [12] 3 5 [22] | [35] [32] 3 - | [56] [32] [56] - |
`,
  },
  {
    id: 'vn-em-gai-mua',
    title: 'Em Gái Mưa',
    subtitle: 'Hương Tràm',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 72,
    tags: ['V-Pop', 'Ballad', 'Hương Tràm'],
    notes: 'Bản ballad quốc dân từ phiên khúc đến cao trào điệp khúc.',
    sheet: `
[55] [12] 3 5 | [23] 5 3 2 | [55] [12] 3 5 | [23] 6 5 3 |
[56] [56] 1 6 | [65] [32] [35] 3 | [56] [23] 5 3 | [21] 2 1 - |
[67] 1 [67] 1 | [71] 3 4 [22] | [71] 2 [71] 2 | [72] 7 5 [33] |
[61] [23] 1 6 | 2 [71] [27] [51] | [11] [34] 1 1 | [12] [17] [12] - |
[67] 1 [67] 1 | [71] 3 4 [22] | [71] 2 [71] 2 | [72] 7 5 [33] |
[61] [23] 1 6 | 2 [71] [27] [51] | - - 0 0 |
`,
  },
  {
    id: 'vn-bong-hoa-dep-nhat',
    title: 'Bông Hoa Đẹp Nhất',
    subtitle: 'Quân A.P',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 1,
    bpm: 78,
    tags: ['V-Pop', 'Ballad', 'Quân A.P'],
    notes: 'Giai điệu êm dịu, dễ nhớ trên 7 phím sáo.',
    sheet: `
[32] [12] 3 3 | [14] [32] [12] 3 | [12] [12] [36] [71] | [21] [72] 2 3 |
[33] [34] [43] [22] | [76] [53] [35] [21] | [32] [11] [56] 0 | [11] 3 2 - |
[21] [72] [23] 3 | [52] [72] [22] [31] | [15] [44] [32] 1 | [55] [55] [12] [22] |
[15] [61] [11] [22] | [17] [77] [54] 3 | [35] [44] [16] 5 | [66] 7 1 - |
`,
  },
  {
    id: 'vn-de-vuong',
    title: 'Đế Vương',
    subtitle: 'Đình Dũng',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 110,
    tags: ['V-Pop', 'Cổ phong', 'Đình Dũng'],
    notes: 'Âm hưởng hào hùng cổ phong, rất hợp tiếng sáo.',
    sheet: `
[62] 3 4 0 | [44] [44] [34] [56] | [65] 5 5 0 | [55] [34] [32] - |
[62] 3 4 0 | [44] [44] [34] [56] | [65] 5 5 0 | [55] [34] [32] - |
[56] 1 2 0 | [22] [22] [12] [65] | [56] [11] [11] [11] | [65] 1 6 - |
[56] 1 2 0 | [22] [22] [12] [65] | [56] [11] [11] [11] | [23] 2 2 - |
[56] 1 2 0 | [22] [22] [12] [65] | [56] [11] [11] [11] | [65] 1 6 - |
[56] 1 2 0 | [22] [22] 2 - |
`,
  },
  {
    id: 'vn-phia-sau-mot-co-gai',
    title: 'Phía Sau Một Cô Gái',
    subtitle: 'Soobin Hoàng Sơn',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 74,
    tags: ['V-Pop', 'Ballad', 'Soobin Hoàng Sơn'],
    notes: 'Bản ballad quen thuộc “Nên anh lùi bước về sau”.',
    sheet: `
[35] [66] [66] 6 | [32] [77] 7 [53] | [35] [66] [66] 6 | [12] [77] [71] 1 |
[23] [33] 3 [12] | [22] [25] 3 [22] | [22] 7 1 - |
[17] 6 [65] 6 | [63] [23] 2 0 | [27] [17] [65] [35] | [23] [21] - 0 |
[66] [66] [76] [53] | 2 [11] [12] 3 |
[17] 6 [65] 6 | [63] [23] 2 0 | [27] [17] [65] [35] | [71] 1 - 0 |
[66] [66] [75] [35] | 7 6 - 0 |
`,
  },
  {
    id: 'vn-roi-toi-luon',
    title: 'Rồi Tới Luôn',
    subtitle: 'Nal',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'recorder',
    source: 'vietnam',
    difficulty: 2,
    bpm: 126,
    tags: ['V-Pop', 'Nhạc trẻ', 'Sôi động'],
    notes: 'Nhịp điệu vui tươi miền Tây, rất hợp chơi đông vui ở Quảng Trường.',
    sheet: `
[66] [66] 2 0 | [24] [55] [56] 5 | [11] [11] 5 0 | [16] [56] 1 6 |
[22] [22] 2 2 | [33] 3 3 - | [66] [66] [66] 6 | [11] [56] [16] [56] |
[62] [34] [43] [22] | [64] 5 - 0 | [35] [33] [21] [12] | 3 6 - 0 |
[66] [12] [22] [12] | 3 6 - 0 | [23] [43] [32] [34] | 3 - 0 0 |
[62] [34] [43] [22] | [64] 5 - 0 |
`,
  },
  // --- Gạch âm nhạc (Music Tiles) ---
  {
    id: 'vn-noi-nay-co-anh-tiles',
    title: 'Nơi Này Có Anh (Gạch âm nhạc)',
    subtitle: 'Sơn Tùng M-TP · Điệp khúc xếp gạch',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'music_tiles',
    source: 'vietnam',
    difficulty: 1,
    bpm: 106,
    tags: ['V-Pop', 'Gạch âm nhạc', 'Sơn Tùng M-TP'],
    notes: 'Bản ngắn phần điệp khúc dùng 8 gạch Do–Do↑, có điểm nhấn gạch đôi.',
    sheet: `
[34] 5 - 0 | [34] 5 - 0 | [34] 5 5 3 | 6 5 - 0 |
[45] 3 2 [12] | - 0 5 [32] | [12] [12] [35] 3 | (1'5) - 0 0 |
[34] 5 - 0 | [34] 5 - 0 | [34] 5 5 3 | 6 5 - 0 |
[45] 3 2 [12] | - 0 5 [32] | 1 2 [35] [32] | (1'1) - - 0 |
`,
  },
  {
    id: 'vn-see-tinh-tiles',
    title: 'See Tình (Gạch âm nhạc)',
    subtitle: 'Hoàng Thùy Linh · Điệp khúc xếp gạch',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'music_tiles',
    source: 'vietnam',
    difficulty: 2,
    bpm: 120,
    tags: ['V-Pop', 'Gạch âm nhạc', 'Hoàng Thùy Linh'],
    notes: 'Đoạn điệp khúc “Tình tình tình tang” có bước gạch Do↑ bắt tai.',
    sheet: `
[1'7] [67] [1'7] [67] | [65] - 0 0 | [1'7] [67] [1'7] [67] | [64] - 0 0 |
[56] [54] [54] 2 | [25] [65] 4 1 | [11] [24] [56] [54] | [11] [24] (15) 5 |
[56] [54] [54] 2 | [25] [65] [42] 1 | [11] [24] [56] [54] | [11] [24] [55] 4 |
`,
  },
  {
    id: 'vn-ben-tren-tang-lau-tiles',
    title: 'Bên Trên Tầng Lầu (Gạch âm nhạc)',
    subtitle: 'Tăng Duy Tân · Điệp khúc xếp gạch',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'music_tiles',
    source: 'vietnam',
    difficulty: 1,
    bpm: 124,
    tags: ['V-Pop', 'Gạch âm nhạc', 'Tăng Duy Tân'],
    notes: 'Vòng điệp khúc xếp gạch gọn gàng, dễ chạy theo nhịp.',
    sheet: `
[23] [45] 6 - | [66] [54] 5 - | [23] [45] 6 - | [66] [66] [54] 6 |
[23] [45] 6 - | [66] [54] 5 - | [23] [45] 6 - | [66] [1'6] [54] 2 |
`,
  },
  // --- Guitar (Đệm hợp âm: 1=C, 2=Dm, 3=Em, 4=F, 5=G, 6=Am, 7=G7) ---
  {
    id: 'vn-noi-nay-co-anh-guitar',
    title: 'Nơi Này Có Anh (Đệm Guitar)',
    subtitle: 'Sơn Tùng M-TP · Vòng hợp âm C–G–Am–Em–F–C–Dm–G',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'guitar',
    source: 'vietnam',
    difficulty: 1,
    bpm: 106,
    tags: ['V-Pop', 'Guitar', 'Sơn Tùng M-TP'],
    notes: 'Vòng Canon kinh điển: 1(C) · 5(G) · 6(Am) · 3(Em) · 4(F) · 1(C) · 2(Dm) · 5(G).',
    sheet: `
1 0 1 1 | 5 0 5 5 | 6 0 6 6 | 3 0 3 3 |
4 0 4 4 | 1 0 1 1 | 2 0 2 2 | 5 0 7 5 |
1 0 1 1 | 5 0 5 5 | 6 0 6 6 | 3 0 3 3 |
4 0 4 4 | 1 0 1 1 | 2 0 5 7 | 1 - - 0 |
`,
  },
  {
    id: 'vn-co-chang-trai-viet-len-cay-guitar',
    title: 'Có Chàng Trai Viết Lên Cây (Đệm Guitar)',
    subtitle: 'Phan Mạnh Quỳnh · OST Mắt Biếc · Vòng Am–F–C–G',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'guitar',
    source: 'vietnam',
    difficulty: 1,
    bpm: 86,
    tags: ['OST', 'Mắt Biếc', 'Guitar', 'Phan Mạnh Quỳnh'],
    notes: 'Đệm hợp âm chậm rãi: 6(Am) · 4(F) · 1(C) · 5(G).',
    sheet: `
6 0 6 6 | 4 0 4 4 | 1 0 1 1 | 5 0 5 5 |
6 0 6 6 | 4 0 4 4 | 1 0 1 1 | 5 0 7 5 |
4 0 4 4 | 5 0 5 5 | 3 0 3 3 | 6 0 6 6 |
2 0 2 2 | 5 0 7 5 | 6 - - 0 |
`,
  },
  {
    id: 'vn-thang-tu-guitar',
    title: 'Tháng Tư Là Lời Nói Dối Của Em (Đệm Guitar)',
    subtitle: 'Hà Anh Tuấn · Vòng Am–F–G–C–Dm–Am–F–G',
    author: 'KPetit · Kho nhạc Việt',
    instrument: 'guitar',
    source: 'vietnam',
    difficulty: 1,
    bpm: 76,
    tags: ['V-Pop', 'Ballad', 'Guitar', 'Hà Anh Tuấn'],
    notes: 'Đệm ballad êm ái cho Guitar 7 hợp âm trong game.',
    sheet: `
6 0 6 6 | 4 0 4 4 | 5 0 5 5 | 1 0 1 1 |
2 0 2 2 | 6 0 6 6 | 4 0 4 4 | 5 0 7 5 |
4 0 4 4 | 5 0 5 5 | 3 0 3 3 | 6 0 6 6 |
2 0 2 2 | 5 0 7 5 | 6 - - 0 |
`,
  },
];
