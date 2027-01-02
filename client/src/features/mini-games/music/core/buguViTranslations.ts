import type { BuguSong } from './buguLibrary';
import { BUGU_VI_COMMUNITY_BY_ID } from './buguViCommunityData';

export interface LocalizedBuguSongView {
  title: string;
  /** Tên gốc tiếng Trung/Nhật khi đã được dịch sang tiếng Việt, để hiển thị phụ hoặc tìm kiếm. */
  originalTitle: string | null;
  subtitle?: string;
  author?: string;
  tags: string[];
}

interface CuratedViEntry {
  title: string;
  subtitle?: string;
}

/** Bản dịch tiếng Việt chuẩn cho toàn bộ 69 bài tuyển chọn gốc trên Bugu Tunes. */
const BUGU_VI_BY_ID: Record<string, CuratedViEntry> = {
  b4d7a2p9: {
    title: 'Bad Apple!! (Quả Táo Hư)',
    subtitle: 'Touhou Project · nomico / Alstroemeria Records',
  },
  '3n4ne9r5': {
    title: 'Nở Rộ Thanh Tao Đi, Hoa Anh Đào Nhuộm Mực',
    subtitle: 'Border of Life · Touhou Youyoumu · ZUN',
  },
  b6m3z8y5: {
    title: 'Đêm Không Ngủ (Bản Petit Planet)',
    subtitle: 'Bất Miên Chi Dạ (Bản gốc)',
  },
  '35fciqfn': {
    title: 'Con Bướm (Chouchou)',
    subtitle: 'Dân ca Đức',
  },
  c6s2l8y4: {
    title: 'Bầu Trời Trong Xanh Trên Liyue',
    subtitle: 'Clear Sky Over Liyue · Genshin Impact',
  },
  zghoi33w: {
    title: 'Luận Cương Của Thiên Thần Tàn Nhẫn (Bản ngắn)',
    subtitle: 'Neon Genesis Evangelion · Hidetoshi Sato',
  },
  f22cu8sd: {
    title: 'Luận Cương Của Thiên Thần Tàn Nhẫn',
    subtitle: "A Cruel Angel's Thesis · Neon Genesis Evangelion · Hidetoshi Sato",
  },
  d5b8j3x7: {
    title: 'Đại Đông Bắc Quê Hương Tôi',
  },
  g3dg9f2m: {
    title: 'Đại Gia Đình Dango (Đệm Guitar)',
    subtitle: 'CLANNAD · Đệm hợp tấu sáo',
  },
  e5fvkp78: {
    title: 'Đại Gia Đình Dango (Bản ngắn)',
    subtitle: 'CLANNAD · Jun Maeda',
  },
  d4ng0fam: {
    title: 'Đại Gia Đình Dango (Dango Daikazoku)',
    subtitle: 'CLANNAD · Jun Maeda',
  },
  cayy6cr9: {
    title: 'Bờ Ruộng Hoàng Hôn',
    subtitle: 'Sáng tác gốc · Âm giai Nhật Bản',
  },
  x6x75awe: {
    title: 'Hội Pháp Sư Fairy Tail (Bản ngắn)',
    subtitle: 'FAIRY TAIL Main Theme · Yasuharu Takanashi',
  },
  ft8m2n5k: {
    title: 'Hội Pháp Sư Fairy Tail (Nhạc chủ đề)',
    subtitle: 'FAIRY TAIL Main Theme · Yasuharu Takanashi',
  },
  f3k8g2b6: {
    title: 'Quả Bảo Điên Cuồng · OP Quả Bảo Đặc Công',
    subtitle: 'Chuyển soạn Petit Planet',
  },
  f6l2r8m4: {
    title: 'Floral Life (Nhạc Làng Henesys)',
    subtitle: 'MapleStory · StudioEIM',
  },
  ymwhsna7: {
    title: 'Bài Hát Con Ếch',
    subtitle: 'Kaeru no Uta · Dân ca Đức',
  },
  '7k9m2x4p': {
    title: 'Nhạc Chủ Đề Genshin Impact',
    subtitle: 'Genshin Impact Main Theme · Yu-Peng Chen / HOYO-MiX',
  },
  g7z4q2s9: {
    title: 'Móc Ngoéo Thề Nguyện (Câu Chỉ Khởi Thệ)',
    subtitle: 'ilem · Lạc Thiên Y',
  },
  mispt2wn: {
    title: 'Cung Tên Hồng Liên (Bản ngắn)',
    subtitle: 'Guren no Yumiya · Attack on Titan · Linked Horizon',
  },
  gr3n7y2m: {
    title: 'Cung Tên Hồng Liên (Guren no Yumiya)',
    subtitle: 'Attack on Titan · Linked Horizon',
  },
  h4p9b2d7: {
    title: 'Chúc Mừng Sinh Nhật (Happy Birthday)',
    subtitle: 'Happy Birthday to You · Mildred J. Hill',
  },
  h7r4k2g8: {
    title: 'Xuân Nhật Ảnh · Haruhikage (Bản MyGO!!!!!)',
    subtitle: "BanG Dream! It's MyGO!!!!!",
  },
  h2h9z6c4: {
    title: 'Biển Hoa (Hoa Hải)',
    subtitle: 'Châu Kiệt Luân (Jay Chou)',
  },
  x7j4l9x2: {
    title: 'Du Hành Giữa Các Vì Sao (Interstellar Journey)',
    subtitle: 'Honkai: Star Rail · Chalili / HOYO-MiX',
  },
  enqriryl: {
    title: 'Jingle Bells · Chuông Ngân Vang (Bản ngắn)',
    subtitle: 'Jingle Bells · Bản chạy thường',
  },
  jb5r2t8v: {
    title: 'Jingle Bells · Chuông Ngân Vang',
    subtitle: 'Jingle Bells · Dân ca Mỹ',
  },
  j5b8s3r6: {
    title: 'Thư Tuyệt Biệt (Quyết Biệt Thư)',
    subtitle: 'Đặng Nghiêu · Bản sáo lấy hơi',
  },
  kd6q8p3w: {
    title: 'Tình Ca Khang Định',
    subtitle: 'Dân ca Tứ Xuyên · Âm giai ngũ cung',
  },
  k3v8g4m6: {
    title: 'Xin Lỗi Vì Quá Dễ Thương (Kawaikute Gomen)',
    subtitle: 'HoneyWorks · Chuyển soạn Petit Planet',
  },
  l7w4s9d2: {
    title: "Khu Rừng Lạc Lối (Saria's Song)",
    subtitle: 'The Legend of Zelda: Ocarina of Time · Koji Kondo',
  },
  '34pufv2h': {
    title: 'Chú Cừu Nhỏ Của Mary',
    subtitle: 'Mary Had a Little Lamb · Đồng dao Mỹ',
  },
  m5x8b3c7: {
    title: 'Nhạc Chủ Đề Mixue (Mật Tuyết Băng Thành)',
    subtitle: 'Mixue Theme Song',
  },
  '2twyadrq': {
    title: 'Bóng Hè (Natsukage)',
    subtitle: 'Summer Lights · AIR · Jun Maeda',
  },
  '8phr8lw6': {
    title: 'Khúc Ca Hân Hoan · Ode to Joy (Đệm Guitar)',
    subtitle: 'Beethoven',
  },
  '0d3j9y4b': {
    title: 'Khúc Ca Hân Hoan (Ode to Joy)',
    subtitle: 'Beethoven',
  },
  '0h4s7n2c': {
    title: 'Ồ! Susanna (Oh! Susanna)',
    subtitle: 'Dân ca Mỹ',
  },
  jnxw068k: {
    title: 'Only My Railgun (Bản ngắn)',
    subtitle: 'A Certain Scientific Railgun · Satoshi Yaginuma',
  },
  '2vnohr29': {
    title: 'Only My Railgun',
    subtitle: 'A Certain Scientific Railgun · Satoshi Yaginuma',
  },
  w7d4o9m2: {
    title: 'Nhạc Chủ Đề Outer Wilds',
    subtitle: 'Outer Wilds Main Theme',
  },
  c9p3y7j5: {
    title: 'Rượu Của Bạn Bè (Bằng Hữu Đích Tửu)',
    subtitle: 'Chuyển soạn Petit Planet',
  },
  g6pf3r9k: {
    title: 'Con Đường Bình Phàm (Bình Phàm Chi Lộ)',
    subtitle: 'Phác Thụ · Đệm hát Guitar',
  },
  g5qf6w3j: {
    title: 'Gió Nổi Rồi (Điệp khúc)',
    subtitle: 'Mãi Lạt Tiêu Dã Dụng Quyển · Đệm hát Guitar',
  },
  g9qt5b8n: {
    title: 'Ngày Nắng (Điệp khúc)',
    subtitle: 'Châu Kiệt Luân (Jay Chou) · Đệm quạt Guitar',
  },
  a89kqsi8: {
    title: 'Hoa Anh Đào Ơi, Em Muốn Gặp Anh (Sakura)',
    subtitle: 'RSP · Nguyên tác Kenichi Takano',
  },
  m4g9s2k7: {
    title: 'Thiên Bản Anh · Senbonzakura (Bản đầy đủ)',
    subtitle: 'Hatsune Miku · Kurousa-P',
  },
  q8b3y6s4: {
    title: 'Thiên Bản Anh (Senbonzakura)',
    subtitle: 'Hatsune Miku · Trích đoạn điệp khúc',
  },
  hzbtd92b: {
    title: 'Tiếng Sóng Triều (Shionari)',
    subtitle: 'CLANNAD · Shinji Orito',
  },
  sp4rk1e9: {
    title: 'Sparkle (Lấp Lánh)',
    subtitle: 'Your Name (Tên Cậu Là Gì?) · RADWIMPS',
  },
  km7n4f2p: {
    title: 'Lối Nhỏ Ánh Sao',
    subtitle: 'Gạch âm nhạc · Bài luyện tập',
  },
  d94l7zjg: {
    title: 'Đêm Lễ Hội Mùa Hè',
    subtitle: 'Sáng tác gốc · Âm giai ngũ cung Nhật Bản',
  },
  s4m8e2r6: {
    title: 'Mùa Hè Của Kikujiro (Summer)',
    subtitle: 'Summer · Joe Hisaishi',
  },
  j3r8s9w2: {
    title: 'Đung Đưa Cô Độc Giữa Ngân Hà',
    subtitle: 'Sway to My Beat in Cosmos · Honkai: Star Rail · HOYO-MiX',
  },
  t4n8m2l6: {
    title: 'TIAN TIAN',
    subtitle: 'Limbus Company · Nhạc Chương 8',
  },
  nvsk9t1c: {
    title: 'Khúc Ca Khắc Ghi Thời Gian (Bản ngắn)',
    subtitle: 'CLANNAD ~AFTER STORY~ OP · Lia · Jun Maeda',
  },
  kjcfvox8: {
    title: 'Khúc Ca Khắc Ghi Thời Gian (Toki wo Kizamu Uta)',
    subtitle: 'CLANNAD ~AFTER STORY~ OP · Lia · Jun Maeda',
  },
  g2tn7v4c: {
    title: 'Tuổi Thơ (Đồng Niên)',
    subtitle: 'La Đại Hữu · Đệm hát Guitar',
  },
  '32528e9g': {
    title: 'Khúc Thi Chim Trời (Tori no Uta)',
    subtitle: 'AIR OP · Lia · Shinji Orito',
  },
  e6c4r8w3: {
    title: "Travelers' Encore (Outer Wilds)",
    subtitle: 'Outer Wilds: Echoes of the Eye',
  },
  x83lhuvi: {
    title: 'Ngôi Sao Nhỏ (Đệm Guitar)',
    subtitle: 'Twinkle Twinkle Little Star · Dân ca Pháp',
  },
  '1r5uc1tm': {
    title: 'Ngôi Sao Nhỏ (Bản đi bộ)',
    subtitle: 'Twinkle Twinkle Little Star · Đi bộ thường',
  },
  plgvcyls: {
    title: 'Ngôi Sao Nhỏ (Twinkle Twinkle Little Star)',
    subtitle: 'Dân ca Pháp',
  },
  l2z9h5t3: {
    title: 'Hai Con Hổ (Kìa Con Bướm Vàng)',
    subtitle: 'Frère Jacques · Đồng dao Pháp',
  },
  w8c2f4n7: {
    title: 'Tôi Chưa Từng Quên (Ngã Bất Tằng Vong Ký)',
  },
  x5l7m2c9: {
    title: 'Tích Liên (Sóng Xưa)',
    subtitle: 'Trương Thiều Hàm / HOYO-MiX',
  },
  z5x8y3l9: {
    title: 'Con Đường Hướng Dương & Renge',
    subtitle: 'Non Non Biyori',
  },
  n4x7y2d6: {
    title: 'Hướng Về Chân Mây (Hướng Vân Đoan)',
    subtitle: 'Tiểu Hà / Hải Dương Bo',
  },
  g4xh8m2p: {
    title: 'Tay Nhỏ Nắm Tay Lớn (Kaze ni Naru)',
    subtitle: 'Đệm quạt Guitar',
  },
  y4u8s2n6: {
    title: 'Genshin Impact Cloud (Vân · Nguyên Thần)',
    subtitle: 'Phim ngắn hoạt hình Genshin Impact Cloud · HOYO-MiX',
  },
};

/**
 * Từ điển tên bài hát phổ biến (bao gồm bài cộng đồng thường gửi lên Bugu Tunes),
 * tra cứu sau khi tách hậu tố phiên bản như （短版）, （完整版）, （副歌）…
 */
const BUGU_VI_BY_BASE_TITLE: Record<string, string> = {
  坏苹果: 'Bad Apple!! (Quả Táo Hư)',
  蝴蝶: 'Con Bướm',
  残酷天使的行动纲领: 'Luận Cương Của Thiên Thần Tàn Nhẫn',
  大东北我的家乡: 'Đại Đông Bắc Quê Hương Tôi',
  团子大家族: 'Đại Gia Đình Dango',
  黄昏田埂: 'Bờ Ruộng Hoàng Hôn',
  妖精的尾巴: 'Hội Pháp Sư Fairy Tail',
  青蛙之歌: 'Bài Hát Con Ếch',
  原神主题曲: 'Nhạc Chủ Đề Genshin Impact',
  勾指起誓: 'Móc Ngoéo Thề Nguyện',
  红莲的弓矢: 'Cung Tên Hồng Liên',
  生日快乐歌: 'Chúc Mừng Sinh Nhật',
  春日影: 'Xuân Nhật Ảnh (Haruhikage)',
  花海: 'Biển Hoa (Hoa Hải)',
  星间旅行: 'Du Hành Giữa Các Vì Sao',
  铃儿响叮当: 'Jingle Bells · Chuông Ngân Vang',
  诀别书: 'Thư Tuyệt Biệt',
  康定情歌: 'Tình Ca Khang Định',
  这么可爱真是抱歉: 'Xin Lỗi Vì Quá Dễ Thương',
  迷失森林: 'Khu Rừng Lạc Lối',
  玛丽的小羊: 'Chú Cừu Nhỏ Của Mary',
  蜜雪冰城: 'Nhạc Chủ Đề Mixue',
  夏影: 'Bóng Hè (Natsukage)',
  欢乐颂: 'Khúc Ca Hân Hoan (Ode to Joy)',
  '噢！苏珊娜': 'Ồ! Susanna',
  星际拓荒主题曲: 'Nhạc Chủ Đề Outer Wilds',
  朋友的酒: 'Rượu Của Bạn Bè',
  平凡之路: 'Con Đường Bình Phàm',
  起风了: 'Gió Nổi Rồi',
  晴天: 'Ngày Nắng',
  樱花樱花想见你: 'Hoa Anh Đào Ơi, Em Muốn Gặp Anh',
  千本樱: 'Thiên Bản Anh (Senbonzakura)',
  潮鸣: 'Tiếng Sóng Triều (Shionari)',
  星星小径: 'Lối Nhỏ Ánh Sao',
  夏祭之夜: 'Đêm Lễ Hội Mùa Hè',
  菊次郎的夏天: 'Mùa Hè Của Kikujiro (Summer)',
  在银河中孤独摇摆: 'Đung Đưa Cô Độc Giữa Ngân Hà',
  铭刻时间的歌: 'Khúc Ca Khắc Ghi Thời Gian',
  童年: 'Tuổi Thơ',
  鸟之诗: 'Khúc Thi Chim Trời (Tori no Uta)',
  小星星: 'Ngôi Sao Nhỏ',
  两只老虎: 'Hai Con Hổ (Kìa Con Bướm Vàng)',
  我不曾忘记: 'Tôi Chưa Từng Quên',
  昔涟: 'Tích Liên',
  向阳路与莲儿: 'Con Đường Hướng Dương & Renge',
  向云端: 'Hướng Về Chân Mây',
  小手拉大手: 'Tay Nhỏ Nắm Tay Lớn',
  '云·原神': 'Genshin Impact Cloud',
  // Các bài nhạc Hoa / Anime / Game phổ biến hay xuất hiện ở mục Cộng đồng
  青花瓷: 'Sứ Thanh Hoa',
  稻香: 'Hương Lúa (Đạo Hương)',
  七里香: 'Thất Lý Hương',
  夜曲: 'Dạ Khúc',
  告白气球: 'Bong Bóng Tỏ Tình',
  兰亭序: 'Lan Đình Tự',
  发如雪: 'Tóc Như Tuyết',
  东风破: 'Đông Phong Phá',
  菊花台: 'Đài Hoa Cúc',
  珊瑚海: 'Biển San Hô',
  听妈妈的话: 'Nghe Lời Mẹ Dặn',
  孤勇者: 'Kẻ Dũng Cảm Cô Độc (Cô Dũng Giả)',
  大鱼: 'Đại Ngư (Cá Lớn)',
  天空之城: 'Lâu Đài Trên Không (Castle in the Sky)',
  千与千寻: 'Vùng Đất Linh Hồn (Spirited Away)',
  永远同在: 'Luôn Bên Nhau (Always With Me)',
  いつも何度でも: 'Luôn Bên Nhau (Always With Me)',
  卡农: 'Canon in D',
  致爱丽丝: 'Gửi Elise (Für Elise)',
  梦中的婚礼: 'Đám Cưới Trong Mơ (Mariage d’Amour)',
  克罗地亚狂想曲: 'Bản Rhapsody Croatia',
  恋爱循环: 'Vòng Xoay Tình Yêu (Renai Circulation)',
  打上花火: 'Pháo Hoa (Uchiage Hanabi)',
  青鸟: 'Chim Xanh (Blue Bird)',
  红莲华: 'Hồng Liên Hoa (Gurenge)',
  前前前世: 'Tiền Tiền Tiền Thế (Zenzenzense)',
  未闻花名: 'Đóa Hoa Ngày Ấy (Anohana)',
  小情歌: 'Bản Tình Ca Nhỏ',
  后来: 'Sau Này',
  光年之外: 'Ngoài Ánh Sáng Năm (Light Years Away)',
  泡沫: 'Bong Bóng (Bào Mạt)',
  演员: 'Diễn Viên',
  年少有为: 'Tuổi Trẻ Tài Cao',
  漠河舞厅: 'Vũ Trường Mạc Hà',
  赤伶: 'Xích Linh',
  探窗: 'Thám Song',
  海底: 'Đáy Biển',
  星茶会: 'Tiệc Trà Ánh Sao',
  夜的钢琴曲: 'Khúc Piano Đêm',
  童话: 'Cổ Tích (Đồng Thoại)',
  十年: 'Mười Năm (Thập Niên)',
  红豆: 'Đậu Đỏ (Hồng Đậu)',
  匆匆那年: 'Năm Tháng Vội Vã',
  月亮代表我的心: 'Ánh Trăng Nói Hộ Lòng Tôi',
  茉莉花: 'Hoa Nhài (Mạt Lỵ Hoa)',
  梁祝: 'Lương Sơn Bá - Chúc Anh Đài',
  彩云追月: 'Mây Đuổi Ánh Trăng',
  恭喜发财: 'Cung Hỷ Phát Tài',
  新年好: 'Chúc Mừng Năm Mới',
  春节序曲: 'Khúc Dạo Đầu Ngày Tết',
  圣诞结: 'Nút Thắt Giáng Sinh',
  平安夜: 'Đêm Thánh Vô Cùng (Silent Night)',
  祝你生日快乐: 'Chúc Mừng Sinh Nhật',
  小毛驴: 'Chú Lừa Nhỏ',
  数鸭子: 'Đếm Vịt',
  世上只有妈妈好: 'Trên Đời Chỉ Có Mẹ Là Tốt Nhất',
  虫儿飞: 'Đom Đóm Bay',
  送别: 'Tiễn Biệt',
  雪绒花: 'Hoa Tuyết Nhung (Edelweiss)',
  友谊地久天长: 'Tình Bạn Vững Bền (Auld Lang Syne)',
  植物大战僵尸: 'Plants vs. Zombies',
  超级玛丽: 'Super Mario',
  俄罗斯方块: 'Tetris (Xếp Hình)',
  不眠之夜: 'Đêm Không Ngủ',
  偏爱: 'Thiên Ái',
  一直很安静: 'Vẫn Luôn Thật Lặng Lẽ',
  此生不换: 'Kiếp Này Không Đổi',
  错位时空: 'Thời Không Sai Lệch',
  白月光与朱砂痣: 'Ánh Trăng Trắng Và Nốt Chu Sa',
  这世界那么多人: 'Thế Giới Này Có Biết Bao Người',
  可能: 'Có Lẽ (Khả Năng)',
  奢香夫人: 'Xa Hương Phu Nhân',
  上春山: 'Lên Núi Mùa Xuân',
  富士山下: 'Dưới Chân Núi Phú Sĩ',
  浮夸: 'Phù Khoa',
  江南: 'Giang Nam',
  修炼爱情: 'Tu Luyện Tình Yêu',
  可惜没如果: 'Tiếc Rằng Không Có Giá Như',
  体面: 'Thể Diện',
  说散就散: 'Nói Tan Là Tan',
  体面地离开: 'Rời Đi Trong Thể Diện',
  辞九门回忆: 'Từ Cửu Môn Hồi Ức',
  琵琶行: 'Tỳ Bà Hành',
  牵丝戏: 'Khiên Ti Hí',
  吹梦到西洲: 'Thổi Mộng Đến Tây Châu',
  芒种: 'Mang Chủng',
  踏山河: 'Đạp Sơn Hà',
  天下: 'Thiên Hạ',
  烟花易冷: 'Pháo Hoa Dễ Tàn',
  青青河边草: 'Cỏ Xanh Ven Sông',
  新贵妃醉酒: 'Tân Quý Phi Túy Tửu',
  清明雨上: 'Mưa Thanh Minh',
  有何不可: 'Có Gì Không Thể',
  断桥残雪: 'Đoạn Kiều Tàn Tuyết',
  素颜: 'Mặt Mộc',
  玫瑰花的葬礼: 'Tang Lễ Hoa Hồng',
  // Các bài phổ biến bổ sung từ danh mục cộng đồng Bugu Tunes
  春风十里报新年: 'Gió Xuân Mười Dặm Báo Năm Mới',
  财神到: 'Thần Tài Đến (Tài Thần Đáo)',
  难忘今宵: 'Khó Quên Đêm Nay (Nan Vong Kim Tiêu)',
  少女A: 'Thiếu Nữ A (Shoujo A)',
  世末歌者: 'Người Hát Cuối Thế Giới (Thế Mạt Ca Giả)',
  耀斑: 'Bùng Cháy (Flare)',
  死别: 'Tử Biệt (Shibetsu)',
  人鱼湾: 'Vịnh Người Cá (Nhân Ngư Loan)',
  花之塔: 'Tháp Hoa (Hana no Tou)',
  强风大背头: 'Gió Mạnh Vuốt Ngược Tóc (Kyoufuu All Back)',
  一生的旅途: 'Hành Trình Cả Đời (Journey of a Lifetime)',
  圣诞快乐劳伦斯先生: 'Giáng Sinh Vui Vẻ, Ngài Lawrence',
  '圣诞快乐，劳伦斯先生': 'Giáng Sinh Vui Vẻ, Ngài Lawrence',
  天龙八部之宿敌: 'Thiên Long Bát Bộ Chi Túc Địch',
  凉凉: 'Lạnh Lẽo (Lương Lương)',
  隐形的翅膀: 'Đôi Cánh Vô Hình',
  荷塘月色: 'Ánh Trăng Trên Hồ Sen',
  小苹果: 'Quả Táo Nhỏ (Tiểu Bình Quả)',
  好运来: 'Vận May Tới (Hảo Vận Lai)',
  暖暖: 'Ấm Áp (Noãn Noãn)',
  雨爱: 'Mưa Yêu (Vũ Ái)',
  反方向的钟: 'Chiếc Đồng Hồ Quay Ngược',
  星露谷物语序曲: 'Khúc Dạo Đầu Stardew Valley',
  名侦探柯南主题曲: 'Nhạc Chủ Đề Thám Tử Lừng Danh Conan',
  哆啦A梦之歌: 'Bài Ca Doraemon',
  大悲咒: 'Chú Đại Bi',
  欢乐斗地主: 'Đấu Địa Chủ Vui Vẻ',
  无呼吸义务: 'Nghĩa Vụ Không Hít Thở (Non-breath Oblige)',
  花之舞: 'Vũ Điệu Của Hoa (Flower Dance)',
  年轮: 'Vòng Năm (Niên Luân)',
  塞尔达摇篮曲: 'Khúc Ru Của Zelda (Zelda’s Lullaby)',
  落花雨: 'Mưa Hoa Rơi (Lạc Hoa Vũ)',
  左手右手: 'Tay Trái Tay Phải',
  莫斯科郊外的晚上: 'Chiều Mátxcơva',
  追梦赤子心: 'Trái Tim Rực Lửa Đuổi Theo Giấc Mơ',
  斯卡布罗集市: 'Hội Chợ Scarborough (Scarborough Fair)',
  婚礼进行曲: 'Hành Khúc Hôn Lễ (Wedding March)',
  葫芦娃: 'Anh Em Hồ Lô',
  因为爱情: 'Bởi Vì Tình Yêu',
  突然的自我: 'Bản Ngã Bất Chợt',
  美人鱼: 'Nàng Tiên Cá (Mỹ Nhân Ngư)',
  玫瑰少年: 'Thiếu Niên Hoa Hồng',
  飞鼠进行曲: 'Hành Khúc Sóc Bay',
  盗将行: 'Đạo Tướng Hành',
  精卫: 'Tinh Vệ',
  小跳蛙: 'Chú Ếch Nhảy Nhỏ',
  小蜜蜂: 'Chú Ong Nhỏ',
  成都: 'Thành Đô',
  奔跑: 'Chạy Đi (Bôn Bào)',
  老人与海: 'Ông Già Và Biển Cả',
  甩葱歌: 'Vũ Điệu Củ Hành (Ievan Polkka)',
  燕无歇: 'Yến Vô Hiết',
  出山: 'Xuất Sơn',
  桃花笑: 'Hoa Đào Cười (Đào Hoa Tiếu)',
  安河桥: 'Cầu An Hà (An Hà Kiều)',
  天外来物: 'Vật Ngoài Hành Tinh',
  皎洁的笑颜: 'Nụ Cười Tựa Ánh Trăng (Moonlike Smile)',
  伴月同眠: 'Ngủ Yên Cùng Ánh Trăng',
  深海少女: 'Thiếu Nữ Đáy Biển Sâu (Shinkai Shoujo)',
  初音未来的消失: 'Sự Biến Mất Của Hatsune Miku',
  神的随波逐流: 'Thuận Theo Ý Trời (Kami no Manimani)',
  妄想感伤代偿联盟: 'Liên Minh Bù Đắp Ảo Tưởng Bi Thương',
  太阳照常升起: 'Mặt Trời Vẫn Mọc Như Thường Lệ',
  啤酒花小曲: 'Khúc Hoa Bia (Stardew Valley)',
  祝你圣诞快乐: 'Chúc Bạn Giáng Sinh Vui Vẻ',
  穿越时空的思念: 'Nỗi Nhớ Vượt Thời Gian',
  我和你: 'Tôi Và Bạn',
  猪猪侠: 'Hiệp Sĩ Lợn (GG Bond)',
  月亮之上: 'Trên Vầng Trăng',
  下山: 'Xuống Núi (Hạ Sơn)',
  世界第一的公主殿下: 'Nàng Công Chúa Số Một Thế Giới (World is Mine)',
  苍海一声笑: 'Thương Hải Nhất Thanh Tiếu',
  幻化成风: 'Hóa Thành Cơn Gió (Kaze ni Naru)',
  离别开出花: 'Ly Biệt Nở Ra Hoa',
};

/** Hậu tố / cụm từ phiên bản thường gặp ở cả bài tuyển chọn lẫn bài cộng đồng. */
const SUFFIX_TRANSLATIONS: ReadonlyArray<[RegExp, string]> = [
  [/[（(【]\s*星布谷地改编\s*[）)】]/g, '(Bản Petit Planet)'],
  [/[（(【]\s*星布谷地\s*[）)】]/g, '(Petit Planet)'],
  [/[（(【]\s*吉他伴奏\s*[）)】]/g, '(Đệm Guitar)'],
  [/[（(【]\s*伴奏\s*[）)】]/g, '(Nhạc đệm)'],
  [/[（(【]\s*完整版\s*[）)】]/g, '(Bản đầy đủ)'],
  [/[（(【]\s*完整\s*[）)】]/g, '(Bản đầy đủ)'],
  [/[（(【]\s*全曲\s*[）)】]/g, '(Bản đầy đủ)'],
  [/[（(【]\s*短版\s*[）)】]/g, '(Bản ngắn)'],
  [/[（(【]\s*简版\s*[）)】]/g, '(Bản rút gọn)'],
  [/[（(【]\s*精简版\s*[）)】]/g, '(Bản rút gọn)'],
  [/[（(【]\s*简易版\s*[）)】]/g, '(Bản đơn giản)'],
  [/[（(【]\s*散步版\s*[）)】]/g, '(Bản đi bộ)'],
  [/[（(【]\s*副歌\s*[）)】]/g, '(Điệp khúc)'],
  [/[（(【]\s*副歌版\s*[）)】]/g, '(Điệp khúc)'],
  [/[（(【]\s*高潮\s*[）)】]/g, '(Cao trào)'],
  [/[（(【]\s*高潮版\s*[）)】]/g, '(Cao trào)'],
  [/[（(【]\s*改编版\s*[）)】]/g, '(Bản chuyển soạn)'],
  [/[（(【]\s*改编\s*[）)】]/g, '(Bản chuyển soạn)'],
  [/[（(【]\s*修改版\s*[）)】]/g, '(Bản chỉnh sửa)'],
  [/[（(【]\s*改良版\s*[）)】]/g, '(Bản cải tiến)'],
  [/[（(【]\s*魔改版\s*[）)】]/g, '(Bản phối lại)'],
  [/[（(【]\s*强兼版\s*[）)】]/g, '(Bản chuyển soạn)'],
  [/[（(【]\s*谷地强兼版\s*[）)】]/g, '(Bản chuyển soạn Petit Planet)'],
  [/[（(【]\s*新版\s*[）)】]/g, '(Bản mới)'],
  [/[（(【]\s*通用\s*[）)】]/g, '(Bản phổ thông)'],
  [/[（(【]\s*舒缓版\s*[）)】]/g, '(Bản êm dịu)'],
  [/[（(【]\s*节选\s*[）)】]/g, '(Trích đoạn)'],
  [/[（(【]\s*选段\s*[）)】]/g, '(Trích đoạn)'],
  [/[（(【]\s*片段\s*[）)】]/g, '(Trích đoạn)'],
  [/[（(【]\s*一段\s*[）)】]/g, '(Một đoạn)'],
  [/[（(【]\s*一部分\s*[）)】]/g, '(Một phần)'],
  [/[（(【]\s*部分\s*[）)】]/g, '(Một phần)'],
  [/[（(【]\s*开头\s*[）)】]/g, '(Mở đầu)'],
  [/[（(【]\s*前段\s*[）)】]/g, '(Đoạn đầu)'],
  [/[（(【]\s*前半段\s*[）)】]/g, '(Nửa đầu)'],
  [/[（(【]\s*上半\s*[）)】]/g, '(Nửa đầu)'],
  [/[（(【]\s*下半\s*[）)】]/g, '(Nửa sau)'],
  [/[（(【]\s*无前奏\s*[）)】]/g, '(Bỏ mở đầu)'],
  [/[（(【]\s*半成品\s*[）)】]/g, '(Bản dang dở)'],
  [/[（(【]\s*可循环\s*[）)】]/g, '(Có thể lặp lại)'],
  [/[（(【]\s*地砖版\s*[）)】]/g, '(Gạch âm nhạc)'],
  [/[（(【]\s*竖笛版\s*[）)】]/g, '(Bản Sáo)'],
  [/[（(【]\s*竖笛改版\s*[）)】]/g, '(Bản chuyển soạn Sáo)'],
  [/[（(【]\s*笛声版\s*[）)】]/g, '(Bản Sáo)'],
  [/[（(【]\s*笛子版\s*[）)】]/g, '(Bản Sáo)'],
  [/[（(【]\s*竖笛\s*[）)】]/g, '(Sáo)'],
  [/[（(【]\s*吉他版\s*[）)】]/g, '(Bản Guitar)'],
  [/[（(【]\s*吉他\s*[）)】]/g, '(Guitar)'],
  [/[（(【]\s*前奏\s*[）)】]/g, '(Mở đầu)'],
  [/[（(【]\s*间奏\s*[）)】]/g, '(Gian tấu)'],
  [/[（(【]\s*尾奏\s*[）)】]/g, '(Đoạn kết)'],
  [/[（(【]\s*纯音乐\s*[）)】]/g, '(Không lời)'],
  [/[（(【]\s*星际拓荒\s*[）)】]/g, '(Outer Wilds)'],
  [/[（(【]\s*第\s*([0-9/]+)\s*小节\s*[）)】]/g, '(Ô nhịp $1)'],
];

const INLINE_TERM_TRANSLATIONS: ReadonlyArray<[RegExp, string]> = [
  [/主题曲/g, 'Nhạc chủ đề'],
  [/片头曲/g, 'Nhạc mở đầu'],
  [/片尾曲/g, 'Nhạc kết thúc'],
  [/插曲/g, 'Nhạc phim'],
  [/练习曲/g, 'Bài luyện tập'],
  [/星布谷地/g, 'Petit Planet'],
  [/原神/g, 'Genshin Impact'],
  [/崩坏：星穹铁道/g, 'Honkai: Star Rail'],
  [/星穹铁道/g, 'Honkai: Star Rail'],
  [/绝区零/g, 'Zenless Zone Zero'],
  [/明日方舟/g, 'Arknights'],
  [/东方Project/g, 'Touhou Project'],
  [/新世纪福音战士/g, 'Neon Genesis Evangelion'],
  [/进击的巨人/g, 'Attack on Titan'],
  [/你的名字。?/g, 'Your Name'],
  [/塞尔达传说/g, 'The Legend of Zelda'],
  [/某科学的超电磁炮/g, 'A Certain Scientific Railgun'],
  [/星际拓荒/g, 'Outer Wilds'],
  [/冒险岛/g, 'MapleStory'],
  [/边狱巴士/g, 'Limbus Company'],
  [/初音未来/g, 'Hatsune Miku'],
  [/周杰伦/g, 'Châu Kiệt Luân'],
  [/久石让/g, 'Joe Hisaishi'],
  [/吉他弹唱伴奏/g, 'Đệm hát Guitar'],
  [/吉他扫弦伴奏/g, 'Đệm quạt Guitar'],
  [/竖笛合奏伴奏/g, 'Đệm hợp tấu sáo'],
  [/音乐地砖/g, 'Gạch âm nhạc'],
  [/法国民谣/g, 'Dân ca Pháp'],
  [/美国民谣/g, 'Dân ca Mỹ'],
  [/德国民谣/g, 'Dân ca Đức'],
  [/美国童谣/g, 'Đồng dao Mỹ'],
  [/法国童谣/g, 'Đồng dao Pháp'],
  [/中国四川民谣/g, 'Dân ca Tứ Xuyên'],
  [/作曲\s*/g, 'Sáng tác: '],
  [/原曲作者\s*/g, 'Tác giả gốc: '],
  [/原曲\s*/g, 'Bản gốc: '],
  [/原创/g, 'Sáng tác gốc'],
  [/副歌节选/g, 'Trích đoạn điệp khúc'],
  [/普通跑/g, 'Chạy thường'],
  [/普通走/g, 'Đi bộ thường'],
];

/** Dịch toàn bộ thẻ (tags) từ Bugu Tunes sang tiếng Việt. */
const BUGU_VI_TAG_MAP: Record<string, string> = {
  BGM: 'BGM',
  Key社: 'Key',
  VOCALOID: 'Vocaloid',
  Vocaloid: 'Vocaloid',
  东方: 'Touhou',
  中文: 'Nhạc Hoa',
  主题曲: 'Nhạc chủ đề',
  久石让: 'Joe Hisaishi',
  伴奏: 'Nhạc đệm',
  入门: 'Cơ bản',
  副歌: 'Điệp khúc',
  动漫: 'Anime',
  原创: 'Tự sáng tác',
  原神: 'Genshin Impact',
  古典: 'Cổ điển',
  周杰伦: 'Châu Kiệt Luân',
  和风: 'Phong cách Nhật',
  国风: 'Cổ phong',
  古风: 'Cổ phong',
  完整: 'Bản đầy đủ',
  完整版: 'Bản đầy đủ',
  短版: 'Bản ngắn',
  弹唱: 'Đệm hát',
  怀旧: 'Hoài niệm',
  抒情: 'Trữ tình',
  摇滚: 'Rock',
  改编版: 'Chuyển soạn',
  改编: 'Chuyển soạn',
  日语: 'Nhạc Nhật',
  星穹铁道: 'Honkai: Star Rail',
  绝区零: 'Zenless Zone Zero',
  崩坏: 'Honkai',
  极难: 'Siêu khó',
  困难: 'Khó',
  简单: 'Dễ',
  欢快: 'Vui tươi',
  民谣: 'Dân ca',
  民歌: 'Dân ca',
  氛围: 'Không khí',
  治愈: 'Chữa lành',
  洗脑: 'Bắt tai',
  洛天依: 'Lạc Thiên Y',
  初音未来: 'Hatsune Miku',
  流行: 'Nhạc trẻ',
  清新: 'Tươi mát',
  游戏: 'Game',
  游戏BGM: 'Nhạc game',
  燃曲: 'Sôi động',
  生日: 'Sinh nhật',
  竖笛: 'Sáo',
  吉他: 'Guitar',
  地砖: 'Gạch âm nhạc',
  音乐地砖: 'Gạch âm nhạc',
  合奏: 'Hợp tấu',
  童谣: 'Thiếu nhi',
  儿歌: 'Thiếu nhi',
  纯音乐: 'Không lời',
  轻音乐: 'Nhạc nhẹ',
  练习曲: 'Luyện tập',
  练习: 'Luyện tập',
  经典: 'Kinh điển',
  节奏: 'Tiết tấu',
  配乐: 'Nhạc nền',
  影视: 'Nhạc phim',
  电影: 'Nhạc phim',
  节日: 'Lễ hội',
  圣诞: 'Giáng sinh',
  新年: 'Năm mới',
  二创: 'Fanmade',
  钢琴: 'Piano',
  // Thẻ bổ sung từ kho nhạc cộng đồng Bugu Tunes
  进阶: 'Nâng cao',
  术力口: 'Vocaloid',
  术曲: 'Vocaloid',
  VOCALOID曲目: 'Vocaloid',
  ボカロ: 'Vocaloid',
  日系: 'Phong cách Nhật',
  进行曲: 'Hành khúc',
  军旅: 'Quân đội',
  军乐: 'Quân nhạc',
  军歌: 'Quân ca',
  军号: 'Kèn quân đội',
  热血: 'Nhiệt huyết',
  虚拟歌手: 'Ca sĩ ảo',
  游戏音乐: 'Nhạc game',
  游戏配乐: 'Nhạc game',
  游戏bgm: 'Nhạc game',
  游戏曲目: 'Nhạc game',
  独立游戏音乐: 'Nhạc game Indie',
  希望: 'Hy vọng',
  边狱巴士: 'Limbus Company',
  华语: 'Nhạc Hoa',
  华语流行: 'C-Pop',
  粤语: 'Nhạc Quảng Đông',
  粤语流行: 'Cantopop',
  励志: 'Truyền cảm hứng',
  吉卜力: 'Studio Ghibli',
  宫崎骏电影: 'Phim Miyazaki',
  器乐: 'Nhạc cụ',
  纯器乐: 'Nhạc cụ',
  喜庆: 'Vui xuân',
  轻快: 'Nhẹ nhàng',
  特摄: 'Tokusatsu',
  电子: 'Điện tử',
  电音: 'EDM',
  电子音乐: 'Nhạc điện tử',
  燃: 'Sôi động',
  燃向: 'Sôi động',
  贺岁: 'Chúc Tết',
  春晚: 'Tết Xuân',
  战斗: 'Chiến đấu',
  传说之下: 'Undertale',
  坚持: 'Kiên trì',
  英文: 'Nhạc Âu Mỹ',
  英文老歌: 'Nhạc Âu Mỹ cổ điển',
  欧美: 'Âu Mỹ',
  音游: 'Nhạc game nhịp điệu',
  舒缓: 'Êm dịu',
  片段: 'Trích đoạn',
  动画: 'Hoạt hình',
  戏腔: 'Hí kịch',
  说唱: 'Rap',
  嘻哈: 'Hip-Hop',
  东方Project: 'Touhou Project',
  东方星莲船: 'Touhou UFO',
  原声: 'OST',
  许嵩: 'Hứa Tung',
  红歌: 'Nhạc cách mạng',
  爱国: 'Yêu nước',
  日语流行: 'J-Pop',
  日系摇滚: 'J-Rock',
  日摇: 'J-Rock',
  儿童: 'Thiếu nhi',
  中国风: 'Trung Hoa',
  塞尔达: 'Zelda',
  塞尔达传说: 'The Legend of Zelda',
  抽象: 'Hài hước',
  犹豫: 'Bâng khuâng',
  娱乐: 'Giải trí',
  二次元: 'ACG',
  插曲: 'Nhạc phim',
  片尾曲: 'Nhạc kết (ED)',
  印象曲: 'Nhạc chủ đề',
  影视配乐: 'Nhạc phim',
  变拍: 'Đổi nhịp',
  明日方舟: 'Arknights',
  凯尔希: 'Kal’tsit',
  日剧: 'Phim Nhật',
  婚礼: 'Đám cưới',
  三国: 'Tam Quốc',
  新三国: 'Tân Tam Quốc',
  释怀: 'Buông bỏ',
  悲壮: 'Bi tráng',
  悲伤: 'Buồn',
  致郁: 'Sâu lắng',
  歌爱雪: 'Kaai Yuki',
  舞曲: 'Nhạc nhảy',
  流行舞曲: 'Dance Pop',
  圆舞曲: 'Valse',
  苏联歌曲: 'Nhạc Liên Xô',
  苏联国歌: 'Quốc ca Liên Xô',
  国歌: 'Quốc ca',
  崩坏星穹铁道: 'Honkai: Star Rail',
  简谱: 'Giản phổ',
  简谱改编: 'Chuyển soạn giản phổ',
  斗地主: 'Đấu Địa Chủ',
  西游记: 'Tây Du Ký',
  主歌: 'Khổ chính',
  甜系: 'Ngọt ngào',
  粗稿: 'Bản nháp',
  恶魔连结: 'Devil Connection',
  回忆: 'Kỷ niệm',
  笛声: 'Tiếng sáo',
  拉丁: 'Latin',
  奥运: 'Olympic',
  钢琴改编: 'Chuyển soạn Piano',
  钢琴曲: 'Nhạc Piano',
  挑战: 'Thử thách',
  交响乐: 'Giao hưởng',
  同人: 'Doujin',
  佛曲: 'Nhạc Phật',
  禅意: 'Thiền định',
  广告曲: 'Nhạc quảng cáo',
  魔性: 'Gây nghiện',
  德语: 'Tiếng Đức',
  童话: 'Cổ tích',
  梦想: 'Ước mơ',
  决心: 'Quyết tâm',
  独奏: 'Độc tấu',
  学堂乐歌: 'Nhạc học đường',
  弹唱伴奏: 'Đệm hát',
  民乐: 'Dân nhạc',
  情歌: 'Tình ca',
  中等: 'Trung bình',
  歌曲: 'Ca khúc',
  夜鹿: 'Yorushika',
  帕瓦小曲: 'Power',
  大病區: 'Hài hước',
  韩流: 'K-Pop',
  童年: 'Tuổi thơ',
  你的名字: 'Your Name',
  梁静茹: 'Lương Tịnh Như',
  乡村: 'Country',
  苏格兰: 'Scotland',
  死灭洄游: 'Jujutsu Kaisen',
  夏日: 'Mùa hè',
};

const BUGU_VI_AUTHOR_MAP: Record<string, string> = {
  布谷小调: 'Bugu Tunes',
  佚名: 'Khuyết danh',
  匿名: 'Ẩn danh',
};

function applyReplacements(text: string, rules: ReadonlyArray<[RegExp, string]>): string {
  let result = text;
  for (const [pattern, replacement] of rules) {
    result = result.replace(pattern, replacement);
  }
  return result.replace(/\s{2,}/g, ' ').trim();
}

const TRAILING_PARENS_RE = /\s*([（(【][^）)】]+[）)】])\s*$/;

/** Chuẩn hóa chuỗi để tìm kiếm tiếng Việt không phân biệt dấu và chữ hoa/thường. */
export function normalizeViSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLocaleLowerCase();
}

function translateTagsToVi(tags: readonly string[]): string[] {
  const result: string[] = [];
  const seen = new Set<string>();
  for (const rawTag of tags) {
    const parts = rawTag.split(/[；;,、]/).map((part) => part.trim()).filter(Boolean);
    for (const part of parts) {
      if (part === '无') continue;
      const mapped = BUGU_VI_TAG_MAP[part] ?? part;
      if (!seen.has(mapped)) {
        seen.add(mapped);
        result.push(mapped);
      }
    }
  }
  return result;
}

/** Dịch tên bài cộng đồng theo từ điển tên gốc + quy tắc hậu tố tiếng Việt. */
export function translateBuguTitleToVi(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) return title;

  const exact = BUGU_VI_BY_BASE_TITLE[trimmed];
  if (exact) return exact;

  // Tách các hậu tố trong ngoặc ở cuối, ví dụ "起风了（完整版）" -> base="起风了", suffix="(Bản đầy đủ)".
  let base = trimmed;
  const suffixes: string[] = [];
  while (true) {
    const match = TRAILING_PARENS_RE.exec(base);
    if (!match) break;
    suffixes.unshift(applyReplacements(match[1], SUFFIX_TRANSLATIONS));
    base = base.slice(0, match.index).trim();
  }

  const translatedBase =
    BUGU_VI_BY_BASE_TITLE[base] ??
    applyReplacements(applyReplacements(base, SUFFIX_TRANSLATIONS), INLINE_TERM_TRANSLATIONS);

  if (suffixes.length > 0) {
    return `${translatedBase} ${suffixes.join(' ')}`.replace(/\s{2,}/g, ' ').trim();
  }
  return translatedBase;
}

function translateSubtitleToVi(subtitle: string | undefined): string | undefined {
  if (!subtitle) return undefined;
  return applyReplacements(applyReplacements(subtitle, SUFFIX_TRANSLATIONS), INLINE_TERM_TRANSLATIONS);
}

/** Dịch tên bài, phụ đề, tác giả mặc định và thẻ của Bugu Tunes khi giao diện là tiếng Việt. */
export function localizeBuguSong(song: BuguSong, language: string): LocalizedBuguSongView {
  if (!language.toLowerCase().startsWith('vi')) {
    return {
      title: song.title,
      originalTitle: null,
      subtitle: song.subtitle,
      author: song.author,
      tags: song.tags,
    };
  }

  const curated = BUGU_VI_BY_ID[song.id] ?? BUGU_VI_COMMUNITY_BY_ID[song.id];
  const title = curated?.title ?? translateBuguTitleToVi(song.title);
  const subtitle = curated?.subtitle ?? translateSubtitleToVi(song.subtitle);
  const author = song.author ? (BUGU_VI_AUTHOR_MAP[song.author] ?? song.author) : undefined;
  const tags = translateTagsToVi(song.tags);

  return {
    title,
    originalTitle: title !== song.title ? song.title : null,
    subtitle,
    author,
    tags,
  };
}
