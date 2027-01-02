"""Zero-dependency Vietnamese (vi-VN) OCR normalization to KPetit's canonical keywords.

Designed for PaddleOCR Vietnamese recognition (`PP-OCRv6-small-rec-vi`), which reads
all 134 Vietnamese diacritic letters alongside Chinese/English/Japanese and can
occasionally drop spaces between words in multi-word UI lines.

Design goals:
- Keep raw `OCRHit.text` intact for diagnostics, UIDs, English text, and custom names.
- Normalize recognized Vietnamese Petit Planet UI phrases, album section/tab headers
  (preserving collection progress counts like `48/96`), and ~5,000+ official Vietnamese
  item/fish/crop/flower/dish/creature/NPC/furniture/clothing names (bundled in
  `resource/data/vi_names.json`, sourced from gameta.gg/petit-planet/vi) into KPetit's
  canonical Simplified Chinese keywords during text matching.
- Never alter Chinese strings, UIDs, or generic English UI strings.
"""
from __future__ import annotations

from difflib import SequenceMatcher
from functools import lru_cache
import json
from pathlib import Path
import re
from typing import Any
import unicodedata

from kpetit.paths import app_root

_CJK_RE = re.compile(r"[\u3400-\u9fff]")
_PUNCT_SPACE_RE = re.compile(r"[\s.,!?:;·•()\[\]「」【】\-_/\"'“”‘’~`…]+")
_COUNT_RE = re.compile(r"\d+\s*/\s*\d+")
_VI_DIACRITIC_RE = re.compile(
    r"[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ"
    r"ĂÂĐÊÔƠƯÁÀẢÃẠẤẦẨẪẬẮẰẲẴẶÉÈẺẼẸẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌỐỒỔỖỘỚỜỞỠỢÚÙỦŨỤỨỪỬỮỰÝỲỶỸỴ]"
)


def vi_compact(text: str) -> str:
    """Unicode NFC, lowercase, strip spaces & common UI punctuation (keeps Vietnamese accents)."""
    if not text:
        return ""
    return _PUNCT_SPACE_RE.sub("", unicodedata.normalize("NFC", text).casefold())


def vi_fold_ascii(text: str) -> str:
    """Fold Vietnamese text to compact lowercase ASCII (accent- and space-insensitive)."""
    if not text:
        return ""
    replaced = unicodedata.normalize("NFC", text).replace("đ", "d").replace("Đ", "d")
    decomposed = unicodedata.normalize("NFD", replaced)
    stripped = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return _PUNCT_SPACE_RE.sub("", stripped.casefold())


# Exact / button-level Vietnamese UI aliases (Vietnamese -> canonical Simplified Chinese).
# Includes short single-word button/tab labels safe for exact match (or header match with count).
VI_EXACT_UI_ALIASES: dict[str, str] = {
    # Buttons & generic actions
    "xác nhận": "确认",
    "đồng ý": "确认",
    "hủy": "取消",
    "huỷ": "取消",
    "hủy bỏ": "取消",
    "huỷ bỏ": "取消",
    "bỏ qua": "跳过",
    "nhận": "领取",
    "đã nhận": "已领取",
    "nhận thưởng": "领取奖励",
    "đổi": "兑换",
    "mua": "购买",
    "bán": "出售",
    "nhặt": "拾取",
    "thu hoạch": "采摘",
    "hái": "采摘",
    "mở": "打开",
    "đóng": "关闭",
    "thư": "飞件箱",
    "cài đặt": "设置",
    "tài khoản": "账号",
    "nấu": "烹饪",
    "nấu ăn": "烹饪",
    "đã hiểu": "学会了",
    "đã học": "学会了",
    "thịt": "肉",
    "trứng": "蛋",
    "sữa": "牛奶",
    # Main HUD / Phone single-word or short labels
    "điện thoại": "手机",
    "túi đồ": "背包",
    "ba lô": "背包",
    "bản đồ": "地图",
    "sự kiện": "活动中心",
    "ghi chú": "备忘录",
    "máy ảnh": "相机",
    "biển sao": "星海唤舟",
    "vịnh sao": "星湾",
    "kỳ vật": "奇物商城",
    "glenn": "格连",
    "nhà nhỏ": "小栖地",
    "thông báo": "提示",
    # Album sections & short tab titles (Omnidex / 万象收藏)
    "vạn tượng": "万象收藏",
    "bách khoa": "万象收藏",
    "sổ tay": "万象收藏",
    "sinh vật": "生物",
    "động vật": "生物",
    "thực vật": "植物",
    "món ăn": "菜肴",
    "ẩm thực": "菜肴",
    "món ngon": "菜肴",
    "đồ ăn": "菜肴",
    "thức ăn": "菜肴",
    "nấu nướng": "菜肴",
    "món nấu": "菜肴",
    "nội thất": "家具",
    "trang phục": "服饰",
    "quần áo": "服饰",
    "tạp hóa": "杂物",
    "linh tinh": "杂物",
    "thủy sinh": "水生",
    "thuỷ sinh": "水生",
    "cá": "水生",
    "đất liền": "陆地",
    "mặt đất": "陆地",
    "trên cạn": "陆地",
    "lục địa": "陆地",
    "côn trùng": "陆地",
    "sâu bọ": "陆地",
    "bờ biển": "海岸",
    "ven biển": "海岸",
    "ven bờ": "海岸",
    "bãi biển": "海岸",
    "bãi cạn": "海岸",
    "vùng triều": "海岸",
    "bãi triều": "海岸",
    "hải sản": "海岸",
    "cây trồng": "作物",
    "nông sản": "作物",
    "nông trại": "作物",
    "hoa màu": "作物",
    "trồng trọt": "作物",
    "hoa": "花",
    "hoa cỏ": "花",
    "loài hoa": "花",
    # Furniture & clothing tab titles (verified against living.json vi labels)
    "bộ": "套组",
    "sinh hoạt": "起居",
    "gia dụng": "起居",
    "đời sống": "起居",
    "tính năng": "功能家具",
    "chức năng": "功能家具",
    "tiện ích": "功能家具",
    "kiến trúc": "硬装",
    "xây dựng": "硬装",
    "trang trí": "装饰物",
    "tiểu cảnh": "装饰物",
    "cây xanh": "绿植",
    "cây cảnh": "绿植",
    "ngoài trời": "户外布设",
    "ngoại thất": "户外布设",
    "sân vườn": "户外布设",
    "khác": "其他",
    "áo": "上装",
    "quần": "下装",
    "váy": "下装",
    "chân váy": "下装",
    "quần/váy": "下装",
    "quần váy": "下装",
    "vớ": "袜子",
    "tất": "袜子",
    "giày": "鞋子",
    "giày dép": "鞋子",
    "dép": "鞋子",
    "phụ kiện": "饰品",
    "trang sức": "饰品",
    "tóc": "头发",
    "kiểu tóc": "头发",
    "mái tóc": "头发",
    "lông mày": "眉毛",
    "chân mày": "眉毛",
    "mắt": "眼睛",
    "đôi mắt": "眼睛",
    "công cụ": "工具",
    "dụng cụ": "工具",
    # Backpack & cooking tabs / proficiency tiers / appliances / categories
    "sắp xếp": "排序",
    "tất cả": "全部",
    "toàn bộ": "全部",
    "đơn giản": "简单",
    "món đơn giản": "简单",
    "đặc trưng": "招牌",
    "chiêu bài": "招牌",
    "món đặc trưng": "招牌",
    "tiệc": "宴客",
    "món tiệc": "宴客",
    "yến tiệc": "宴客",
    "đãi tiệc": "宴客",
    "bí truyền": "秘制",
    "món bí truyền": "秘制",
    "nhập môn": "入门",
    "mới học": "入门",
    "thành thạo": "掌握",
    "thuần thục": "熟练",
    "tinh thông": "熟练",
    "hoàn hảo": "完美",
    "trái cây": "水果类",
    "hoa quả": "水果类",
    "hoa tươi": "鲜花",
    "ngũ cốc": "谷物",
    "lương thực": "谷物",
    "rau củ": "蔬菜类",
    "rau quả": "蔬菜类",
    "rau": "蔬菜类",
    "nồi": "煮锅",
    "nồi nấu": "煮锅",
    "nồi súp": "煮锅",
    "lò": "烤箱",
    "lò nướng": "烤箱",
    "máy ép": "榨汁机",
    "máy xay": "榨汁机",
    "khổng lồ": "巨型",
    "cỡ lớn": "巨型",
    "siêu lớn": "巨型",
    "nhắc nhở": "提示",
    "cảnh báo": "提示",
}

# Multi-word Vietnamese UI phrases safe for both exact and substring matching.
# Ordered longest-first when compiled.
VI_PHRASE_UI_ALIASES: dict[str, str] = {
    # Album / Omnidex headers, sections & tabs
    "bộ sưu tập vạn tượng": "万象收藏",
    "vạn tượng sưu tập": "万象收藏",
    "thu thập vạn tượng": "万象收藏",
    "bách khoa toàn thư": "万象收藏",
    "sổ tay sưu tập": "万象收藏",
    "bộ sưu tập": "万象收藏",
    "vạn tượng": "万象收藏",
    "bách khoa": "万象收藏",
    "điểm sưu tập": "收藏值",
    "giá trị sưu tập": "收藏值",
    "sinh vật thủy sinh": "生物 水生",
    "sinh vật thuỷ sinh": "生物 水生",
    "sinh vật đất liền": "生物 陆地",
    "sinh vật trên cạn": "生物 陆地",
    "sinh vật mặt đất": "生物 陆地",
    "sinh vật bờ biển": "生物 海岸",
    "sinh vật ven biển": "生物 海岸",
    "sinh vật ven bờ": "生物 海岸",
    "sinh vật vùng triều": "生物 海岸",
    "sinh vật bãi triều": "生物 海岸",
    "sinh vật biển": "生物 海岸",
    "sinh vật nước": "水生",
    "thủy sinh": "水生",
    "thuỷ sinh": "水生",
    "đất liền": "陆地",
    "mặt đất": "陆地",
    "trên cạn": "陆地",
    "lục địa": "陆地",
    "côn trùng": "陆地",
    "sâu bọ": "陆地",
    "bờ biển": "海岸",
    "ven biển": "海岸",
    "ven bờ": "海岸",
    "bãi biển": "海岸",
    "bãi cạn": "海岸",
    "vùng triều": "海岸",
    "bãi triều": "海岸",
    "hải sản": "海岸",
    "cây trồng": "作物",
    "nông trại": "作物",
    "nông sản": "作物",
    "hoa màu": "作物",
    "trồng trọt": "作物",
    "loài hoa": "花",
    "hoa cỏ": "花",
    "sinh vật": "生物",
    "động vật": "生物",
    "thực vật": "植物",
    "món ăn": "菜肴",
    "ẩm thực": "菜肴",
    "món ngon": "菜肴",
    "đồ ăn": "菜肴",
    "thức ăn": "菜肴",
    "nấu nướng": "菜肴",
    "món nấu": "菜肴",
    "nội thất chức năng": "功能家具",
    "nội thất cơ bản": "起居",
    "sinh hoạt": "起居",
    "gia dụng": "起居",
    "đời sống": "起居",
    "chức năng": "功能家具",
    "tính năng": "功能家具",
    "tiện ích": "功能家具",
    "nội thất liền": "硬装",
    "kiến trúc": "硬装",
    "xây dựng": "硬装",
    "đồ trang trí": "装饰物",
    "vật trang trí": "装饰物",
    "trang trí": "装饰物",
    "tiểu cảnh": "装饰物",
    "bố trí ngoài trời": "户外布设",
    "ngoài trời": "户外布设",
    "ngoại thất": "户外布设",
    "sân vườn": "户外布设",
    "cây xanh": "绿植",
    "cây cảnh": "绿植",
    "nội thất": "家具",
    "bộ nội thất": "套组",
    "bộ trang phục": "套装",
    "trang phục bộ": "套装",
    "đồ liền thân": "连体装",
    "áo liền quần": "连体装",
    "váy liền": "连体装",
    "quần/váy": "下装",
    "quần váy": "下装",
    "chân váy": "下装",
    "giày dép": "鞋子",
    "phụ kiện": "饰品",
    "trang sức": "饰品",
    "kiểu tóc": "头发",
    "mái tóc": "头发",
    "lông mày": "眉毛",
    "chân mày": "眉毛",
    "đôi mắt": "眼睛",
    "công cụ": "工具",
    "dụng cụ": "工具",
    "trang phục": "服饰",
    "quần áo": "服饰",
    "tạp hóa": "杂物",
    "linh tinh": "杂物",
    # Backpack sorting & cooking UI
    "thứ tự mặc định": "默认顺序",
    "theo phẩm chất": "按品质",
    "theo số lượng": "按数量",
    "theo thời gian nhận": "按获取",
    "giá bán": "出售价格",
    "bắt đầu nấu ăn": "开始烹饪",
    "bắt đầu nấu": "开始烹饪",
    "nấu ngay": "开始烹饪",
    "nấu ăn": "开始烹饪",
    "thiếu nguyên liệu": "食材不足",
    "nguyên liệu không đủ": "食材不足",
    "không đủ nguyên liệu": "食材不足",
    "chờ thành thạo": "待掌握",
    "chưa thành thạo": "待掌握",
    "độ thành thạo hôm nay đã đầy": "今日熟练度已满",
    "thành thạo hôm nay đã đầy": "今日熟练度已满",
    "độ thành thạo hôm nay đã đạt giới hạn": "今日熟练度已满",
    "đạt giới hạn độ thành thạo": "今日熟练度已满",
    "đạt giới hạn hôm nay": "今日熟练度已满",
    "túi đồ đã đầy": "背包已满",
    "ba lô đã đầy": "背包已满",
    "túi đã đầy": "背包已满",
    "hãy dọn túi đồ": "请先清理背包",
    "vui lòng dọn túi đồ": "请先清理背包",
    "dọn dẹp túi đồ": "请先清理背包",
    "không đủ chỗ trống": "背包已满",
    "nguyên liệu phẩm chất cao": "高品质",
    "phẩm chất cao": "高品质",
    "nguyên liệu cao cấp": "高品质",
    "nguyên liệu hiếm": "高品质",
    "cần thêm": "需放入",
    "cần cho vào": "需放入",
    "cần đặt vào": "需放入",
    "vui lòng thêm": "需放入",
    "hãy thêm": "需放入",
    "công thức hiện tại cần": "菜谱需要",
    "công thức cần": "菜谱需要",
    "nguyên liệu cần": "菜谱需要",
    "món ăn cần": "菜谱需要",
    "món đơn giản": "简单",
    "món đặc trưng": "招牌",
    "món tiệc": "宴客",
    "món bí truyền": "秘制",
    "công thức bí mật": "秘制",
    "đơn giản": "简单",
    "đặc trưng": "招牌",
    "yến tiệc": "宴客",
    "bí truyền": "秘制",
    "tất cả": "全部",
    "toàn bộ": "全部",
    "trái cây": "水果类",
    "hoa quả": "水果类",
    "các loại hoa": "鲜花",
    "hoa tươi": "鲜花",
    "ngũ cốc": "谷物",
    "hạt ngũ cốc": "谷物",
    "lương thực": "谷物",
    "rau củ": "蔬菜类",
    "rau quả": "蔬菜类",
    "nguyên liệu khác": "其他",
    "nồi nấu": "煮锅",
    "nồi súp": "煮锅",
    "lò nướng": "烤箱",
    "máy ép trái cây": "榨汁机",
    "máy ép": "榨汁机",
    "máy xay sinh tố": "榨汁机",
    "máy xay": "榨汁机",
    "khám phá thành công": "探索成功",
    "mở khóa món mới": "探索成功",
    "mở khóa công thức mới": "探索成功",
    "lần đầu nấu được": "第一次做出",
    "lần đầu làm ra": "第一次做出",
    "lần đầu chế biến": "第一次做出",
    "không thể cho vào": "无法放入",
    "không thể đặt vào": "无法放入",
    "không thể thêm vào": "无法放入",
    # Start game / Title screen / Update / Restart / Login
    "nhấn vào màn hình để vào trò chơi": "点击屏幕进入游戏",
    "nhấn vào màn hình để vào game": "点击屏幕进入游戏",
    "chạm vào màn hình để vào trò chơi": "点击屏幕进入游戏",
    "chạm vào màn hình để vào game": "点击屏幕进入游戏",
    "nhấn để vào trò chơi": "点击进入游戏",
    "nhấn để vào game": "点击进入游戏",
    "chạm để vào trò chơi": "点击进入游戏",
    "chạm để vào game": "点击进入游戏",
    "nhấn để bắt đầu trò chơi": "点击开始游戏",
    "nhấn để bắt đầu game": "点击开始游戏",
    "bắt đầu trò chơi": "开始游戏",
    "bắt đầu game": "开始游戏",
    "vào trò chơi": "进入游戏",
    "vào game": "进入游戏",
    "đăng nhập lại": "重新登录",
    "vui lòng đăng nhập lại": "请重新登录",
    "đăng nhập bằng mật khẩu": "密码登录",
    "đăng nhập bằng mã qr": "扫码登录",
    "quay lại đăng nhập": "返回登录",
    "đăng nhập": "登录",
    "đang tải tài nguyên": "加载中",
    "đang vào trò chơi": "正在进入",
    "đang vào game": "正在进入",
    "đang tải": "加载中",
    "phát hiện phiên bản mới": "发现新版本",
    "phiên bản mới": "发现新版本",
    "cập nhật tài nguyên": "资源更新",
    "tải bản cập nhật": "下载更新",
    "cập nhật ngay": "立即更新",
    "bắt đầu tải": "开始下载",
    "cập nhật hoàn tất": "更新完成",
    "vui lòng khởi động lại": "请重启",
    "khởi động lại trò chơi": "重启游戏",
    "khởi động lại game": "重启游戏",
    "khởi động lại": "重新启动",
    # Continue / Claim / Reward overlays
    # Note: monthly/season pass daily claim overlays ("Nhấn vào chỗ bất kỳ để nhận thưởng",
    # "Thẻ Tháng", "Thẻ Mùa", "Gia hạn") are handled natively by `ui_overlays.py` with
    # Vietnamese purchase-protection rules, so keep them untranslated here.
    "nhấn vào chỗ bất kỳ để tiếp tục": "点击屏幕继续",
    "chạm vào chỗ bất kỳ để tiếp tục": "点击屏幕继续",
    "nhấn vào nơi bất kỳ để tiếp tục": "点击屏幕继续",
    "nhấn bất kỳ đâu để tiếp tục": "点击屏幕继续",
    "nhấn màn hình để tiếp tục": "点击屏幕继续",
    "nhấn để tiếp tục": "点击继续",
    "chạm để tiếp tục": "点击继续",
    "nhấn vào chỗ bất kỳ để đóng": "点击空白处关闭",
    "chạm vào chỗ bất kỳ để đóng": "点击空白处关闭",
    "nhận thưởng hôm nay": "领取今日奖励",
    "nhận được vật phẩm": "获得物品",
    "vật phẩm nhận được": "获得物品",
    "nhận vật phẩm": "获得物品",
    "chúc mừng nhận được": "恭喜获得",
    # Main HUD & Phone Apps
    "hiển thị con trỏ chuột": "显示鼠标",
    "hiển thị chuột": "显示鼠标",
    "trung tâm sự kiện": "活动中心",
    "dấu chân loomix": "络米足迹",
    "dấu chân lomi": "络米足迹",
    "đơn hàng sao": "星订单",
    "hộp thư": "飞件箱",
    "phi kiện hộp": "飞件箱",
    "hướng dẫn chợ ngân hà": "街市导览",
    "chợ phiên ngân hà": "星空街市",
    "chợ ngân hà": "星空街市",
    "cửa hàng kỳ vật": "奇物商城",
    "tiệm của glenn": "格连商店",
    "cửa hàng glenn": "格连商店",
    "làm vườn rực rỡ": "缤纷园艺",
    "làm vườn": "缤纷园艺",
    "vườn hoa": "缤纷园艺",
    "trồng hoa": "缤纷园艺",
    "gọi thuyền biển sao": "星海唤舟",
    "góc phố nhỏ": "小街角",
    # Mail / Claims / Bazaar / Redeem
    "nhận tất cả": "一键领取",
    "nhận hết": "一键领取",
    "nhận nhanh": "一键领取",
    "xóa thư đã đọc": "删除已读",
    "xoá thư đã đọc": "删除已读",
    "xóa đã đọc": "删除已读",
    "xoá đã đọc": "删除已读",
    "thư hằng ngày": "日常飞件",
    "thư hàng ngày": "日常飞件",
    "thư hệ thống": "系统飞件",
    "giao lưu hằng ngày": "每日交游",
    "giao lưu hàng ngày": "每日交游",
    "đổi mã quà tặng": "兑换码",
    "mã đổi thưởng": "兑换码",
    "mã quà tặng": "兑换码",
    "đổi mã": "兑换码",
    "đổi thành công": "兑换成功",
    "mã đã hết hạn": "已过期",
    "mã không hợp lệ": "无效",
    "đã sử dụng": "已使用",
    # Network & system prompts
    "mất kết nối với máy chủ": "与服务器断开",
    "mất kết nối máy chủ": "与服务器断开",
    "lỗi kết nối máy chủ": "服务器连接失败",
    "mất kết nối mạng": "网络连接已断开",
    "lỗi kết nối mạng": "网络连接异常",
    "mạng bất thường": "网络异常",
    "lỗi mạng": "网络错误",
    "kiểm tra kết nối mạng": "请检查网络",
    "hết thời gian kết nối": "连接超时",
    "quá thời gian kết nối": "连接超时",
    "kết nối lại": "重新连接",
    "thoát trò chơi": "退出游戏",
    "thoát game": "退出游戏",
    "nạp tiền": "充值",
    # Pickup / Cooking / Fishing / NPC / Stamina / Visit
    "nhặt bóng tuyết": "拾取雪球",
    "chuyển sang tự do nấu ăn": "切换至自由烹饪",
    "chuyển sang nấu ăn tự do": "切换至自由烹饪",
    "chuyển sang nấu tự do": "切换至自由烹饪",
    "chuyển sang chế độ nấu tự do": "切换至自由烹饪",
    "thoát tự do nấu ăn": "退出自由烹饪",
    "thoát nấu ăn tự do": "退出自由烹饪",
    "thoát nấu tự do": "退出自由烹饪",
    "thoát chế độ nấu tự do": "退出自由烹饪",
    "tự do nấu ăn": "自由烹饪",
    "nấu ăn tự do": "自由烹饪",
    "nấu tự do": "自由烹饪",
    "khám phá món ăn": "探索菜肴",
    "khám phá công thức": "探索菜肴",
    "kỹ năng nấu ăn": "烹饪能力",
    "năng lực nấu ăn": "烹饪能力",
    "khả năng nấu ăn": "烹饪能力",
    "cấp nấu ăn": "烹饪能力",
    "trình độ nấu ăn": "烹饪能力",
    "đã thành thạo": "已掌握",
    "chờ khám phá": "待探索",
    "tỏa sáng mới": "焕发了新光彩",
    "toả sáng mới": "焕发了新光彩",
    "cá thể rực rỡ": "焕彩个体",
    "rực rỡ": "焕彩",
    "lần đầu câu được": "第一次钓到了",
    "lần đầu bắt được": "第一次捕到了",
    "không đủ thể lực": "没有力气时无法使用工具",
    "không thể tăng thể lực": "无法增加体力",
    "tổng kết tương tác bạn bè": "好友互动总结",
    "trở thành bạn thân": "结成挚友",
    "đi chợ ngân hà": "去星空街市",
    "tặng quà": "送份礼物",
    "không có gì": "没什么事",
    "có việc tìm bạn": "有事找你",
    "trò chuyện": "找你聊天",
    "đối phương đã tắt quyền ghé thăm": "对方已关闭访问权限",
    "mã sao không hợp lệ": "星空码无效",
    "hết điểm sinh khí trực tuyến": "联机生机值已耗尽",
    "sinh khí trực tuyến đã cạn": "联机生机值已耗尽",
}


def _build_lookup_tables(
    mapping: dict[str, str],
) -> tuple[dict[str, str], dict[str, str]]:
    compact_map: dict[str, str] = {}
    ascii_map: dict[str, str] = {}
    for vi_key, zh_val in mapping.items():
        ck = vi_compact(vi_key)
        if ck:
            compact_map.setdefault(ck, zh_val)
        fk = vi_fold_ascii(vi_key)
        # Only register accent-folded ASCII lookup for multi-word or distinctive Vietnamese keys
        # (avoid short ambiguous ASCII words colliding with English strings).
        if fk and (len(fk) >= 6 or (_VI_DIACRITIC_RE.search(vi_key) and len(fk) >= 4)):
            ascii_map.setdefault(fk, zh_val)
    return compact_map, ascii_map


_EXACT_COMPACT, _EXACT_ASCII = _build_lookup_tables({**VI_EXACT_UI_ALIASES, **VI_PHRASE_UI_ALIASES})

# Accent-folded exact lookup for short Vietnamese tab/section words (used ONLY when paired with
# an explicit X/Y collection progress count, e.g. "Món ãn 80/120" or "Ao 12/40").
_COUNT_TOKEN_ASCII: dict[str, str] = {}
for _vi_k, _zh_v in {**VI_EXACT_UI_ALIASES, **VI_PHRASE_UI_ALIASES}.items():
    _fk = vi_fold_ascii(_vi_k)
    if _fk and len(_fk) >= 2:
        _COUNT_TOKEN_ASCII.setdefault(_fk, _zh_v)

# Phrases sorted longest-first for substring normalization.
_PHRASE_COMPACT_ITEMS: tuple[tuple[str, str], ...] = tuple(
    sorted(
        ((vi_compact(k), v) for k, v in VI_PHRASE_UI_ALIASES.items() if vi_compact(k)),
        key=lambda item: len(item[0]),
        reverse=True,
    )
)
_PHRASE_ASCII_ITEMS: tuple[tuple[str, str], ...] = tuple(
    sorted(
        (
            (vi_fold_ascii(k), v)
            for k, v in VI_PHRASE_UI_ALIASES.items()
            if len(vi_fold_ascii(k)) >= 7
        ),
        key=lambda item: len(item[0]),
        reverse=True,
    )
)
# Shorter accent-folded phrases (len >= 5, e.g. "monan", "bobien", "venbo", "doan", "hoaco",
# "caxanh") allowed when text has Vietnamese diacritics OR carries an X/Y progress count.
_PHRASE_SHORT_ASCII_ITEMS: tuple[tuple[str, str], ...] = tuple(
    sorted(
        (
            (vi_fold_ascii(k), v)
            for k, v in VI_PHRASE_UI_ALIASES.items()
            if len(vi_fold_ascii(k)) >= 4
        ),
        key=lambda item: len(item[0]),
        reverse=True,
    )
)


@lru_cache(maxsize=1)
def _load_vi_game_names() -> tuple[
    dict[str, str],
    dict[str, str],
    dict[str, str],
    tuple[tuple[str, str], ...],
    tuple[tuple[str, str], ...],
]:
    """Load official Vietnamese -> Simplified Chinese item/creature/dish/NPC/furniture/clothing names."""
    candidates = (
        app_root() / "resource" / "data" / "vi_names.json",
        Path(__file__).resolve().parents[3] / "resource" / "data" / "vi_names.json",
    )
    raw_data: dict[str, Any] = {}
    for path in candidates:
        if path.is_file():
            try:
                loaded: Any = json.loads(path.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    raw_data = loaded
                    break
            except (OSError, ValueError):
                continue

    compact_map: dict[str, str] = {}
    ascii_map: dict[str, str] = {}
    short_ascii_map: dict[str, str] = {}
    handbook_substring_map: dict[str, str] = {}
    for section in ("names", "album_sets", "living_names"):
        table = raw_data.get(section)
        if not isinstance(table, dict):
            continue
        for zh_name, vi_name in table.items():
            if not isinstance(zh_name, str) or not isinstance(vi_name, str):
                continue
            ck = vi_compact(vi_name)
            if ck and ck not in compact_map:
                compact_map[ck] = zh_name
                if section in ("names", "album_sets") and len(ck) >= 5:
                    handbook_substring_map[ck] = zh_name
            fk = vi_fold_ascii(vi_name)
            if not fk:
                continue
            if len(fk) >= 5:
                if fk not in ascii_map:
                    ascii_map[fk] = zh_name
            elif len(fk) >= 2 and (_VI_DIACRITIC_RE.search(vi_name) or " " in vi_name.strip()):
                if fk not in short_ascii_map:
                    short_ascii_map[fk] = zh_name

    # Longest-first compact entries for substring extraction in dialogue/toasts (handbook items only)
    substring_items = tuple(
        sorted(handbook_substring_map.items(), key=lambda item: len(item[0]), reverse=True)
    )
    # Index for conservative fuzzy nameplate matching on folded ASCII keys
    fuzzy_items = tuple(ascii_map.items())
    return compact_map, ascii_map, short_ascii_map, substring_items, fuzzy_items


@lru_cache(maxsize=1)
def _load_zh_to_vi_names() -> dict[str, str]:
    """Load official Petit Planet Simplified Chinese -> Vietnamese display name map."""
    zh_to_vi: dict[str, str] = {}
    path = app_root() / "resource" / "data" / "vi_names.json"
    if not path.is_file():
        return zh_to_vi
    try:
        data: Any = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return zh_to_vi
    if not isinstance(data, dict):
        return zh_to_vi
    for section in ("names", "living_names", "album_sets"):
        mapping = data.get(section)
        if not isinstance(mapping, dict):
            continue
        for zh_name, vi_name in mapping.items():
            if isinstance(zh_name, str) and isinstance(vi_name, str) and zh_name.strip() and vi_name.strip():
                zh_to_vi.setdefault(zh_name.strip(), vi_name.strip())
    return zh_to_vi


_OWNED_BADGE_RE = re.compile(r"^【已拥有[：:]\s*(\d+)】$")


def translate_zh_to_vi_name(name: str, *, compact: bool = False) -> str:
    """Translate a canonical Simplified Chinese game item/flower/plant name to official Petit Planet Vietnamese."""
    if not name:
        return name
    owned = _OWNED_BADGE_RE.match(name)
    if owned:
        return f"Đã có: {owned.group(1)}"
    for prefix in ("创想卡·", "创想卡：", "创想卡:"):
        if name.startswith(prefix):
            inner = translate_zh_to_vi_name(name[len(prefix) :], compact=False)
            return ("Thẻ · " if compact else "Thẻ Ý Tưởng · ") + inner
    zh_to_vi = _load_zh_to_vi_names()
    direct = zh_to_vi.get(name)
    if direct is not None:
        return direct
    for suffix, vi_prefix in (
        ("种子", "Hạt Giống "),
        ("花苞", "Nụ "),
        ("苞", "Nụ "),
        ("幼苗", "Mầm "),
        ("株", "Cây "),
        ("苗", "Mầm "),
    ):
        if name.endswith(suffix) and len(name) > len(suffix):
            base = zh_to_vi.get(name[: -len(suffix)])
            if base is not None:
                return vi_prefix + base
    return name


def _fuzzy_match_vi_name(fk: str, fuzzy_items: tuple[tuple[str, str], ...]) -> str | None:
    """Return a unique close match (>= 0.86 similarity, clear margin >= 0.04) for tiny OCR typos."""
    n = len(fk)
    if n < 6:
        return None
    best_score = 0.0
    second_score = 0.0
    best_zh: str | None = None
    max_len_diff = max(2, n // 5)
    for cand_fk, zh_name in fuzzy_items:
        if abs(len(cand_fk) - n) > max_len_diff:
            continue
        score = SequenceMatcher(None, fk, cand_fk).ratio()
        if score > best_score:
            if zh_name != best_zh:
                second_score = best_score
            best_score = score
            best_zh = zh_name
        elif zh_name != best_zh and score > second_score:
            second_score = score
    if best_zh is not None and best_score >= 0.86 and (best_score - second_score) >= 0.04:
        return best_zh
    return None


def normalize_vi_game_name(text: str, *, fuzzy: bool = True) -> str:
    """Map an official Vietnamese item/fish/crop/flower/dish/creature/NPC/living name to Simplified Chinese."""
    if not text or _CJK_RE.search(text):
        return text
    compact_map, ascii_map, short_ascii_map, _, fuzzy_items = _load_vi_game_names()
    ck = vi_compact(text)
    if not ck:
        return text
    hit = compact_map.get(ck)
    if hit is not None:
        return hit
    fk = vi_fold_ascii(text)
    if not fk:
        return text
    hit = ascii_map.get(fk)
    if hit is not None:
        return hit
    # Short Vietnamese item names (e.g. "Cá Hề", "Cá Hổ", "Tỏi", "Ngô", "Dứa") with a dropped accent.
    stripped = text.strip()
    if len(fk) < 5 and (_VI_DIACRITIC_RE.search(stripped) or " " in stripped or not stripped.isupper()):
        short_hit = short_ascii_map.get(fk)
        if short_hit is not None:
            return short_hit
    if fuzzy and (_VI_DIACRITIC_RE.search(stripped) or " " in stripped or len(fk) >= 8):
        fuzzy_hit = _fuzzy_match_vi_name(fk, fuzzy_items)
        if fuzzy_hit is not None:
            return fuzzy_hit
    return text


def normalize_vi_ocr(text: str) -> str:
    """Normalize recognized Vietnamese game UI text to canonical Simplified Chinese.

    Preserves numeric progress counts (e.g. `48/96`, `12/20`) for album/header readers.
    Returns `text` unchanged for Chinese text, UIDs, and generic English strings.
    """
    if not text or _CJK_RE.search(text):
        return text

    counts = _COUNT_RE.findall(text)
    label_only = _COUNT_RE.sub(" ", text).strip() if counts else text
    count_suffix = (" " + " ".join(c.replace(" ", "") for c in counts)) if counts else ""

    ck = vi_compact(label_only)
    if not ck:
        return text

    # 1. Exact UI / button / header / tab match (handles dropped spaces like "Nhậntấtcả" or "Thủysinh48/96")
    exact = _EXACT_COMPACT.get(ck)
    if exact is not None:
        return f"{exact}{count_suffix}"

    # 2. Exact official Vietnamese game name (fish, crop, flower, dish, creature, NPC, furniture, clothing)
    compact_names, ascii_names, _, substring_names, _ = _load_vi_game_names()
    if not counts:
        name_hit = compact_names.get(ck)
        if name_hit is not None:
            return name_hit

    # 3. Accent-folded exact match for multi-word / distinctive Vietnamese phrases or names
    fk = vi_fold_ascii(label_only)
    has_vi_accent = bool(_VI_DIACRITIC_RE.search(label_only))
    if fk:
        exact_ascii = _EXACT_ASCII.get(fk)
        if exact_ascii is not None:
            return f"{exact_ascii}{count_suffix}"
        if counts:
            token_ascii = _COUNT_TOKEN_ASCII.get(fk)
            if token_ascii is not None:
                return f"{token_ascii}{count_suffix}"
        else:
            name_ascii = ascii_names.get(fk)
            if name_ascii is not None:
                return name_ascii

    # 4. Substring phrase normalization for headers / sentences / toasts / modals
    #    (e.g. "Sinh vật Thủy sinh 48/96" -> "生物 水生 48/96",
    #          "Đổi thành công! Vui lòng vào hộp thư để nhận" -> "兑换成功 飞件箱")
    matched_parts: list[str] = []
    remaining_ck = ck
    for vi_ck, zh_val in _PHRASE_COMPACT_ITEMS:
        if vi_ck in remaining_ck:
            if zh_val not in matched_parts:
                matched_parts.append(zh_val)
            remaining_ck = remaining_ck.replace(vi_ck, " ")

    if fk and (not matched_parts or counts):
        remaining_fk = vi_fold_ascii(remaining_ck) if matched_parts else fk
        ascii_table = _PHRASE_SHORT_ASCII_ITEMS if (counts or has_vi_accent) else _PHRASE_ASCII_ITEMS
        for vi_fk, zh_val in ascii_table:
            if vi_fk in remaining_fk:
                if zh_val not in matched_parts:
                    matched_parts.append(zh_val)
                remaining_fk = remaining_fk.replace(vi_fk, " ")

    # Also check short exact/accent-folded tab tokens when paired with a progress count
    # (e.g. "Thực vật · Hoa 12/40", "Sinh vật · Bờ biên 15/30", "Trang phục · Áo 12/40")
    if counts and remaining_ck.strip():
        for tok in re.split(r"[\s·•\-/|,:;]+", label_only):
            tok_ck = vi_compact(tok)
            if not tok_ck:
                continue
            tok_zh = _EXACT_COMPACT.get(tok_ck) or _COUNT_TOKEN_ASCII.get(vi_fold_ascii(tok))
            if tok_zh and tok_zh not in matched_parts:
                matched_parts.append(tok_zh)

    # Also extract any embedded official Vietnamese item/fish/creature/dish name in Vietnamese sentences
    if has_vi_accent or matched_parts:
        for vi_ck, zh_name in substring_names:
            if vi_ck in remaining_ck:
                matched_parts.append(zh_name)
                remaining_ck = remaining_ck.replace(vi_ck, " ")
                break

    if matched_parts:
        # Disambiguate shared Vietnamese "Bộ" between furniture lead tab (套组) and clothing lead tab (套装).
        if "服饰" in matched_parts and "套组" in matched_parts:
            matched_parts = ["套装" if p == "套组" else p for p in matched_parts]
        elif "家具" in matched_parts and "套装" in matched_parts:
            matched_parts = ["套组" if p == "套装" else p for p in matched_parts]
        return f"{' '.join(matched_parts)}{count_suffix}"

    return text
