"""Unit tests for Vietnamese (vi-VN) OCR normalization, model dictionary, and game matchers."""
from __future__ import annotations

import json
from pathlib import Path
import unittest

from kpetit.agent.vi_text import (
    normalize_vi_game_name,
    normalize_vi_ocr,
    translate_zh_to_vi_name,
    vi_compact,
    vi_fold_ascii,
)
from kpetit.agent.zh_text import normalize_zh_ocr, normalize_zh_recipe_name, zh_text_matches

ROOT = Path(__file__).resolve().parents[1]


class ViOcrTests(unittest.TestCase):
    def test_ocr_dictionary_contains_full_vietnamese_alphabet(self):
        keys = set((ROOT / "resource/model/ocr/keys.txt").read_text(encoding="utf-8").splitlines())
        vi_chars = (
            "ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ"
            "ĂÂĐÊÔƠƯÁÀẢÃẠẤẦẨẪẬẮẰẲẴẶÉÈẺẼẸẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌỐỒỔỖỘỚỜỞỠỢÚÙỦŨỤỨỪỬỮỰÝỲỶỸỴ"
        )
        missing = [ch for ch in vi_chars if ch not in keys]
        self.assertEqual(missing, [])

    def test_vi_ui_normalization_and_space_drop_tolerance(self):
        self.assertEqual(normalize_zh_ocr("Nhận tất cả"), "一键领取")
        self.assertEqual(normalize_zh_ocr("Nhậntấtcả"), "一键领取")
        self.assertEqual(normalize_zh_ocr("Nhan tat ca"), "一键领取")
        self.assertEqual(normalize_zh_ocr("Xác nhận"), "确认")
        self.assertEqual(normalize_zh_ocr("Hộp thư"), "飞件箱")
        self.assertEqual(normalize_zh_ocr("Dấu Chân Loomix"), "络米足迹")
        self.assertEqual(normalize_zh_ocr("Trung tâm sự kiện"), "活动中心")
        self.assertEqual(normalize_zh_ocr("Bộ Sưu Tập"), "万象收藏")
        self.assertEqual(normalize_zh_ocr("Chợ Ngân Hà"), "星空街市")
        self.assertEqual(normalize_zh_ocr("Tiệm Của Glenn"), "格连商店")
        self.assertEqual(normalize_zh_ocr("Đăng nhập"), "登录")
        self.assertEqual(normalize_zh_ocr("Bắt đầu trò chơi"), "开始游戏")
        self.assertEqual(normalize_zh_ocr("Nhấn vào chỗ bất kỳ để tiếp tục"), "点击屏幕继续")
        self.assertIn("兑换成功", normalize_zh_ocr("Đổi thành công! Vui lòng vào hộp thư để nhận"))
        self.assertIn("网络异常", normalize_zh_ocr("Mạng bất thường, vui lòng đăng nhập lại (2001/4)"))

        # Must match via zh_text_matches seamlessly
        self.assertTrue(zh_text_matches("Nhận tất cả", "一键领取", exact=True))
        self.assertTrue(zh_text_matches("Trung tâm sự kiện", "活动中心"))
        self.assertTrue(zh_text_matches("Tiệm Của Glenn", "格连商店"))

    def test_generic_english_and_uid_untouched(self):
        self.assertEqual(normalize_zh_ocr("UID: 123456789"), "UID: 123456789")
        self.assertEqual(normalize_zh_ocr("Tap anywhere to continue"), "Tap anywhere to continue")
        self.assertEqual(normalize_vi_ocr("活动中心"), "活动中心")

    def test_official_vietnamese_game_names_bundled(self):
        self.assertEqual(normalize_vi_game_name("Cá Koi Calico"), "三色锦鲤")
        self.assertEqual(normalize_vi_game_name("CáKoiCalico"), "三色锦鲤")
        # Conservative fuzzy match handles minor OCR typos on tiny album nameplates
        self.assertEqual(normalize_vi_game_name("Cá Koi Callco"), "三色锦鲤")
        self.assertEqual(normalize_zh_recipe_name("Bánh Quy Đám Mây"), "云朵小饼干")
        self.assertEqual(normalize_zh_recipe_name("Bắp Cải Tươi Tốt"), "丰硕卷心菜")
        self.assertEqual(normalize_zh_recipe_name("Lúa nước"), "水稻")
        self.assertEqual(normalize_vi_game_name("Lúa Nước"), "水稻")
        self.assertEqual(normalize_vi_game_name("Lua nuoc"), "水稻")
        # Furniture & clothing Vietnamese names bundled from aggregatorViNames.json & living.json
        self.assertEqual(normalize_vi_game_name("Băng Đô Thời Gian 2027"), "2027时光发箍")
        self.assertEqual(normalize_vi_game_name("Vợt Côn Trùng Đêm Sao"), "星夜捕虫网")
        self.assertEqual(normalize_vi_game_name("Rìu Đa Năng Lumenite"), "辉晶镐斧")
        # Short Vietnamese item names with dropped diacritics on 1280x720 screens
        self.assertEqual(normalize_vi_game_name("Cá Hê"), "小丑鱼")
        self.assertEqual(normalize_vi_game_name("Ca He"), "小丑鱼")
        self.assertEqual(normalize_vi_game_name("Cá Hô"), "水虎鱼")
        self.assertEqual(normalize_vi_game_name("Toi"), "大蒜")
        self.assertEqual(normalize_vi_game_name("Dua"), "菠萝")
        # Synthetic uppercase test tokens must remain untouched
        self.assertEqual(normalize_vi_game_name("AAAQ"), "AAAQ")
        self.assertEqual(normalize_zh_ocr("Yunguo"), "云果")
        self.assertEqual(normalize_zh_ocr("Isaki"), "伊佐奇")
        self.assertEqual(vi_compact("Cá Koi Calico!"), "cákoicalico")
        self.assertEqual(vi_fold_ascii("Bánh Quy Đám Mây"), "banhquydammay")

    def test_album_headers_tabs_and_counts_in_vietnamese(self):
        # Section & tab headers MUST preserve collection progress counts (e.g. 48/96),
        # including when PaddleOCR drops spaces between Vietnamese text and digits.
        self.assertEqual(normalize_zh_ocr("Bộ Sưu Tập Vạn Tượng"), "万象收藏")
        self.assertEqual(normalize_zh_ocr("Bô Sưu Tâp Vạn Tượng"), "万象收藏")
        self.assertEqual(normalize_zh_ocr("Bộ Sưu Tập"), "万象收藏")
        self.assertEqual(normalize_zh_ocr("Thủy sinh 48/96"), "水生 48/96")
        self.assertEqual(normalize_zh_ocr("Thủysinh48/96"), "水生 48/96")
        self.assertEqual(normalize_zh_ocr("Sinh vật Thủy sinh 48/96"), "生物 水生 48/96")
        self.assertEqual(normalize_zh_ocr("Sinh vật · Thủy sinh48/96"), "生物 水生 48/96")
        self.assertEqual(normalize_zh_ocr("Trên cạn 12/40"), "陆地 12/40")
        self.assertEqual(normalize_zh_ocr("Đất liền 12/40"), "陆地 12/40")
        self.assertEqual(normalize_zh_ocr("Đấtliền12/40"), "陆地 12/40")
        self.assertEqual(normalize_zh_ocr("Sinh vật · Đất liền 12/40"), "生物 陆地 12/40")
        self.assertEqual(normalize_zh_ocr("Sinh vật · Đat liên 12/40"), "生物 陆地 12/40")
        self.assertEqual(normalize_zh_ocr("Vùng triều 15/30"), "海岸 15/30")
        self.assertEqual(normalize_zh_ocr("Bờ biển 15/30"), "海岸 15/30")
        self.assertEqual(normalize_zh_ocr("Bờ biên 15/30"), "海岸 15/30")
        self.assertEqual(normalize_zh_ocr("Sinh vật · Bờ biên 15/30"), "生物 海岸 15/30")
        self.assertEqual(normalize_zh_ocr("Cây trồng 12/20"), "作物 12/20")
        self.assertEqual(normalize_zh_ocr("Câytrồng12/20"), "作物 12/20")
        self.assertEqual(normalize_zh_ocr("Nông trại 12/20"), "作物 12/20")
        self.assertEqual(normalize_zh_ocr("Hoa 35/60"), "花 35/60")
        self.assertEqual(normalize_zh_ocr("Hoa35/60"), "花 35/60")
        self.assertEqual(normalize_zh_ocr("Thực vật · Hoa 35/60"), "植物 花 35/60")
        self.assertEqual(normalize_zh_ocr("Món ăn 80/120"), "菜肴 80/120")
        self.assertEqual(normalize_zh_ocr("Món ãn 80/120"), "菜肴 80/120")
        self.assertEqual(normalize_zh_ocr("Mónăn80/120"), "菜肴 80/120")
        self.assertEqual(normalize_zh_ocr("Nội thất Liền 10/50"), "硬装 10/50")
        self.assertEqual(normalize_zh_ocr("Nội thất · Nội thất chức năng 12/45"), "功能家具 家具 12/45")
        self.assertEqual(normalize_zh_ocr("Đồ Liền Thân 5/20"), "连体装 5/20")
        self.assertEqual(normalize_zh_ocr("Trang phục · Áo 10/50"), "服饰 上装 10/50")
        # Section tiles on album home
        self.assertEqual(normalize_zh_ocr("Sinh vật"), "生物")
        self.assertEqual(normalize_zh_ocr("Thực vật"), "植物")
        self.assertEqual(normalize_zh_ocr("Nội thất"), "家具")
        self.assertEqual(normalize_zh_ocr("Trang phục"), "服饰")

    def test_pipeline_json_matches_vietnamese_prompts(self):
        common = json.loads((ROOT / "resource/pipeline/common.json").read_text(encoding="utf-8"))
        self.assertIn("Nhận thưởng", common["KPetit_RewardLayer"]["expected"])

        start_game = json.loads((ROOT / "resource/pipeline/start_game.json").read_text(encoding="utf-8"))
        self.assertRegex("Nhấn để vào trò chơi", start_game["KPetit_StartGame_Enter"]["expected"])
        self.assertRegex("Đang tải", start_game["KPetit_StartGame_Loading"]["expected"])
        self.assertRegex("Xác nhận", start_game["KPetit_StartGame_UpdateButton"]["expected"])
        self.assertRegex("Đăng nhập", start_game["KPetit_StartGame_Login"]["expected"])

    def test_vietnamese_auto_cooking_ocr_and_resource_labels(self):
        # Resource pack label defaults to Vietnamese
        vi_i18n = json.loads((ROOT / "resource/i18n/vi_vn.json").read_text(encoding="utf-8"))
        self.assertIn("Tiếng Việt", vi_i18n["resource.default.label"])

        # Auto-cooking buttons, modes, tabs, tiers, appliances, categories, toasts
        self.assertEqual(normalize_zh_ocr("Bắt đầu nấu ăn"), "开始烹饪")
        self.assertEqual(normalize_zh_ocr("Bắt đầu nấu"), "开始烹饪")
        self.assertEqual(normalize_zh_ocr("Thiếu nguyên liệu"), "食材不足")
        self.assertEqual(normalize_zh_ocr("Khám phá món ăn"), "探索菜肴")
        self.assertEqual(normalize_zh_ocr("Chuyển sang nấu tự do"), "切换至自由烹饪")
        self.assertEqual(normalize_zh_ocr("Thoát nấu tự do"), "退出自由烹饪")
        self.assertEqual(normalize_zh_ocr("Kỹ năng nấu ăn"), "烹饪能力")
        self.assertEqual(normalize_zh_ocr("Đơn giản"), "简单")
        self.assertEqual(normalize_zh_ocr("Đặc trưng"), "招牌")
        self.assertEqual(normalize_zh_ocr("Món tiệc"), "宴客")
        self.assertEqual(normalize_zh_ocr("Bí truyền"), "秘制")
        self.assertEqual(normalize_zh_ocr("Nhập môn"), "入门")
        self.assertEqual(normalize_zh_ocr("Thành thạo"), "掌握")
        self.assertEqual(normalize_zh_ocr("Thuần thục"), "熟练")
        self.assertEqual(normalize_zh_ocr("Hoàn hảo"), "完美")
        self.assertEqual(normalize_zh_ocr("Tất cả"), "全部")
        self.assertEqual(normalize_zh_ocr("Trái cây"), "水果类")
        self.assertEqual(normalize_zh_ocr("Hoa tươi"), "鲜花")
        self.assertEqual(normalize_zh_ocr("Ngũ cốc"), "谷物")
        self.assertEqual(normalize_zh_ocr("Rau củ"), "蔬菜类")
        self.assertEqual(normalize_zh_ocr("Nồi nấu"), "煮锅")
        self.assertEqual(normalize_zh_ocr("Lò nướng"), "烤箱")
        self.assertEqual(normalize_zh_ocr("Máy ép"), "榨汁机")
        self.assertEqual(normalize_zh_ocr("Túi đồ đã đầy"), "背包已满")
        self.assertEqual(normalize_zh_ocr("Độ thành thạo hôm nay đã đầy"), "今日熟练度已满")
        self.assertIn("需放入", normalize_zh_ocr("Cần thêm Trái cây"))
        self.assertIn("菜谱需要", normalize_zh_ocr("Công thức cần Cá Chép"))
        self.assertEqual(normalize_zh_ocr("Khám phá thành công"), "探索成功")
        self.assertIn("第一次做出", normalize_zh_ocr("Lần đầu nấu được Bánh Quy Đám Mây"))
        # Verify multi-box Vietnamese screen text & ResultPage.names (Python 3.12 + cv2 runtime)
        try:
            from types import SimpleNamespace
            from kpetit.agent.cooking.start.l2.start import ResultPage
            from kpetit.agent.layers.l1.ops import text_key
            from kpetit.agent.shared.screen_text import says
        except (ModuleNotFoundError, SyntaxError):
            pass
        else:
            self.assertTrue(
                says(
                    [SimpleNamespace(text="Nhấn vào chỗ bất kỳ"), SimpleNamespace(text="để tiếp tục")],  # type: ignore[list-item]
                    ("点击屏幕继续",),
                )
            )
            self.assertTrue(
                says(
                    [SimpleNamespace(text="Nhận được"), SimpleNamespace(text="vật phẩm")],  # type: ignore[list-item]
                    ("获得物品",),
                )
            )
            page = ResultPage("first_cook", (640, 610), text_key("Lần đầu nấu được Bánh Quy Đám Mây"))
            self.assertTrue(page.names("云朵小饼干"))

    def test_item_labels_vietnamese_translation(self):
        # Official Petit Planet Vietnamese names for flowers, buds, plants, seeds, crops, trees, items & cards
        self.assertEqual(translate_zh_to_vi_name("黄百合"), "Bách Hợp Vàng")
        self.assertEqual(translate_zh_to_vi_name("黄百合株"), "Cây Bách Hợp Vàng")
        self.assertEqual(translate_zh_to_vi_name("黄百合花苞"), "Nụ Bách Hợp Vàng")
        self.assertEqual(translate_zh_to_vi_name("白冰凌花苞"), "Nụ Adonis Băng Trắng")
        self.assertEqual(translate_zh_to_vi_name("黄百合种子"), "Hạt Giống Bách Hợp Vàng")
        self.assertEqual(translate_zh_to_vi_name("银杏树"), "Cây Ngân Hạnh")
        self.assertEqual(translate_zh_to_vi_name("丰硕小麦株"), "Cây Lúa Mì Tươi Tốt")
        self.assertEqual(translate_zh_to_vi_name("三色锦鲤"), "Cá Koi Calico")
        self.assertEqual(translate_zh_to_vi_name("【已拥有：12】"), "Đã có: 12")
        self.assertEqual(
            translate_zh_to_vi_name("创想卡·星夜捕虫网", compact=True),
            "Thẻ · Vợt Côn Trùng Đêm Sao",
        )
        self.assertEqual(
            translate_zh_to_vi_name("创想卡·星夜捕虫网", compact=False),
            "Thẻ Ý Tưởng · Vợt Côn Trùng Đêm Sao",
        )
        # Glenn & gardening shop Vietnamese OCR normalization
        self.assertEqual(normalize_zh_ocr("Glenn"), "格连")
        self.assertEqual(normalize_zh_ocr("Làm Vườn Rực Rỡ"), "缤纷园艺")


if __name__ == "__main__":
    unittest.main()
