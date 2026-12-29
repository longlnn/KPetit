/** Localize raw Chinese progress/error lines from the Python album & bag scanners into Vietnamese. */
import { uiLanguage } from '@/i18n';

const TAB_VI: Readonly<Record<string, string>> = {
  生物: 'Sinh vật',
  植物: 'Thực vật',
  菜肴: 'Món ăn',
  家具: 'Nội thất',
  服饰: 'Trang phục',
  服装: 'Trang phục',
  杂物: 'Tạp hóa',
  水生: 'Thủy sinh',
  陆地: 'Trên cạn',
  海岸: 'Bờ biển',
  作物: 'Cây trồng',
  花: 'Hoa',
  套组: 'Bộ nội thất',
  套装: 'Bộ trang phục',
  起居: 'Sinh hoạt',
  功能家具: 'Nội thất chức năng',
  硬装: 'Nội thất liền',
  装饰物: 'Đồ trang trí',
  绿植: 'Cây xanh',
  户外布设: 'Ngoài trời',
  其他: 'Khác',
  连体装: 'Đồ liền thân',
  上装: 'Áo',
  下装: 'Quần/Váy',
  袜子: 'Vớ',
  鞋子: 'Giày',
  饰品: 'Phụ kiện',
  头发: 'Kiểu tóc',
  眉毛: 'Lông mày',
  眼睛: 'Mắt',
  工具: 'Công cụ',
};

function viTab(name: string): string {
  return TAB_VI[name] ?? name;
}

const EXACT_VI: Readonly<Record<string, string>> = {
  '正在连接万象收藏…': 'Đang kết nối Bộ Sưu Tập…',
  '当前位于图鉴子页，正在返回万象收藏首页…': 'Đang ở trang con, quay về trang chính Bộ Sưu Tập…',
  '请在游戏中打开万象收藏首页，保持默认分组。': 'Hãy mở trang chính Bộ Sưu Tập trong game và giữ nhóm mặc định.',
  '未能返回万象收藏首页，请检查游戏画面状态。': 'Không thể quay về trang chính Bộ Sưu Tập, hãy kiểm tra màn hình game.',
  '检测到持续滚动，已自动降低速度。': 'Phát hiện danh sách đang cuộn liên tục, đã tự động giảm tốc độ.',
  '页面已切换，停止输入。': 'Trang đã bị chuyển, dừng thao tác.',
  '扫描期间游戏窗口尺寸发生变化，请保持窗口大小稳定后重试。': 'Kích thước cửa sổ game thay đổi trong lúc quét, hãy giữ cố định và thử lại.',
  '点击失败，请确认游戏窗口在前台。': 'Nhấp chuột thất bại, hãy đảm bảo cửa sổ game ở phía trước.',
  '拖动失败，请确认游戏窗口在前台。': 'Kéo danh sách thất bại, hãy đảm bảo cửa sổ game ở phía trước.',
  '画面重叠不足，请降低拖动速度并保持默认分组。': 'Độ trùng khớp khung hình chưa đủ, hãy giảm tốc độ cuộn và giữ nhóm mặc định.',
  '未找到图鉴分组，请使用默认分组并展开列表。': 'Không tìm thấy nhóm Bộ Sưu Tập, hãy dùng nhóm mặc định và mở rộng danh sách.',
  '未找到列表边界。': 'Không tìm thấy giới hạn cuối danh sách.',
  '扫描完成，正在匹配手册。': 'Quét hoàn tất, đang đối chiếu với sổ tay.',
  '图鉴同步已停止。': 'Đã dừng đồng bộ Bộ Sưu Tập.',
  '背包扫描已停止。': 'Đã dừng quét túi đồ.',
  '请至少选择一个生物分类。': 'Hãy chọn ít nhất một mục Sinh vật.',
  '请至少选择一个万象收藏分类。': 'Hãy chọn ít nhất một mục Bộ Sưu Tập.',
  '还没有打开万象收藏的分类。': 'Chưa mở mục nào trong Bộ Sưu Tập.',
  '没有找到背包，请在游戏里回到能走动的主界面，或先打开背包，再重试。': 'Không tìm thấy túi đồ, hãy quay về màn hình chính hoặc mở sẵn túi đồ rồi thử lại.',
  '背包没有打开，请先在游戏里打开背包，再重试。': 'Túi đồ chưa mở, hãy mở túi đồ trong game rồi thử lại.',
  '背包两屏之间接不上，请不要操作游戏，保持窗口大小不变后重试。': 'Không ghép được các màn hình túi đồ, đừng thao tác game và giữ nguyên kích thước cửa sổ rồi thử lại.',
};

export function localizeScanLine(line: string): string {
  if (uiLanguage() !== 'vi-VN') return line;
  const exact = EXACT_VI[line];
  if (exact) return exact;

  let m: RegExpMatchArray | null;
  if ((m = /^开始扫描\s+(.+?)\s*·\s*已收集\s*(\d+)$/.exec(line))) {
    return `Bắt đầu quét ${viTab(m[1])} · Đã sưu tập ${m[2]}`;
  }
  if ((m = /^(.+?)\s*·\s*已截取\s*(\d+)\s*屏，正在(拼接|识别)$/.exec(line))) {
    const action = m[3] === '拼接' ? 'đang ghép ảnh' : 'đang nhận diện';
    return `${viTab(m[1])} · Đã chụp ${m[2]} màn hình, ${action}`;
  }
  if ((m = /^(.+?)\s*·\s*正在识别\s*(\d+)\/(\d+)$/.exec(line))) {
    return `${viTab(m[1])} · Đang nhận diện ${m[2]}/${m[3]}`;
  }
  if ((m = /^(.+?)\s*·\s*(下滑|回到顶部)\s*(\d+)$/.exec(line))) {
    const dir = m[2] === '下滑' ? 'Cuộn xuống' : 'Về đầu trang';
    return `${viTab(m[1])} · ${dir} ${m[3]}`;
  }
  if ((m = /^(.+?)\s*·\s*游戏与本地均为\s*(\d+)，跳过滚动扫描$/.exec(line))) {
    return `${viTab(m[1])} · Game và dữ liệu máy đều là ${m[2]}, bỏ qua cuộn quét`;
  }
  if ((m = /^(.+?)\s*·\s*当前未收集，已跳过滚动。?$/.exec(line))) {
    return `${viTab(m[1])} · Hiện chưa sưu tập mục nào, bỏ qua cuộn.`;
  }
  if ((m = /^(.+?)\s*·\s*标题里的收集数量认不清（(.+?)），跳过，本地进度不变$/.exec(line))) {
    return `${viTab(m[1])} · Không đọc rõ số lượng trên tiêu đề (${m[2]}), bỏ qua để giữ nguyên tiến độ.`;
  }
  if ((m = /^(.+?)\s*·\s*认出\s*(\d+)\s*件已收集，标题写着\s*(\d+)\s*件，这一栏没有采用，请重新同步$/.exec(line))) {
    return `${viTab(m[1])} · Nhận diện ${m[2]} mục nhưng tiêu đề ghi ${m[3]}, bỏ qua mục này — hãy đồng bộ lại.`;
  }
  if ((m = /^(.+?)\s*·\s*已缓存识别结果（读出\s*(\d+)\s*\/\s*已收集\s*(\d+)\s*\/\s*图鉴\s*(\d+)）(?:。列表里数到\s*(\d+)\s*件，标题写着\s*(\d+)\s*件)?$/.exec(line))) {
    const base = `${viTab(m[1])} · Đã lưu kết quả (đọc ${m[2]} / sưu tập ${m[3]} / bộ sưu tập ${m[4]})`;
    return m[5] && m[6] ? `${base}. Đếm được ${m[5]} mục trên danh sách, tiêu đề ghi ${m[6]}` : base;
  }
  if ((m = /^未识别到(.+?)，请确认游戏使用简体中文并保持在万象收藏界面。?$/.exec(line))) {
    return `Không nhận diện được mục ${viTab(m[1])}, hãy đảm bảo đang ở giao diện Bộ Sưu Tập.`;
  }
  if ((m = /^未识别到(.+?)$/.exec(line))) {
    return `Không nhận diện được mục ${viTab(m[1])}.`;
  }
  if ((m = /^无法进入(.+?)$/.exec(line))) {
    return `Không thể vào mục ${viTab(m[1])}.`;
  }
  if ((m = /^「(.+?)」未找到列表边界。?$/.exec(line))) {
    return `Không tìm thấy giới hạn cuối danh sách của «${viTab(m[1])}».`;
  }
  if ((m = /^有分类没有同步，本地进度不变：(.+?)。可以再同步一次。?$/.exec(line))) {
    const tabs = m[1].split('、').map(viTab).join(', ');
    return `Một số mục chưa đồng bộ (giữ nguyên tiến độ): ${tabs}. Bạn có thể đồng bộ lại.`;
  }
  return line;
}
