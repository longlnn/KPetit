"""L2 for the screen that 开始烹饪 is on, and for what comes after the click until that screen is back. It is the same wherever a
dish is made: the stove (``CookingStoveVision``), free cooking and a 探索菜肴 page (``FreeCookingVision``) have more on theirs.

What comes after the click, in this order (as recorded at the stove, 2026-12-18):

1. What the game asks, if it does (``warning``).
2. The cook at work, 1.7 s with nothing on it that is known.
3. The cutscene, with the badge ``[Esc] 跳过`` in its corner.
4. What came of it. A special dish has the showcase with a title, 完美 or 奇迹盛宴 (``result_title``), any other its proficiency at the
   lower left, and one that is new to the game 探索成功 or 第一次做出了… (``result``). Then the experience. A tap moves them on.
5. 获得物品 (``result``), until it is tapped.

The detectors are the stable edition's ``CookingVision`` at d1327e0e, called unchanged. ``result`` is from
``recipe_result.result_page`` at a58ae498: 探索成功 with the dish title, the ``第一次做出了…`` dialog, and 获得物品.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Literal

import cv2
import numpy as np

from kpetit.agent.cooking.after_start import SAFE_CONTINUE_CLICK, CookingSkipController
from kpetit.agent.cooking.names import recipe_key
from kpetit.agent.cooking.vision import CookStartButton, CookingVision, Question, SlotSafetyReport
from kpetit.agent.cooking.vision.buttons import (
    COOK_START_BRIGHT_MIN_VAL,
    COOK_START_BTN_ROI,
    COOK_START_DIMMED_MIN_SAT,
    COOK_START_DIMMED_MIN_VAL,
    COOK_START_YELLOW_MIN_RATIO,
    COOK_START_YELLOW_MIN_SAT,
)
from kpetit.agent.layers.l1 import BasicOps, Command, Observation
from kpetit.agent.layers.l1.ops import text_key
from kpetit.agent.layers.l2.closed_loop import STALE_LOOKS
from kpetit.agent.layers.task import Task
from kpetit.agent.shared.cutscene import CutsceneStep
from kpetit.agent.shared.reward_page import shows_reward
from kpetit.agent.task_control import TaskStopped

from kpetit.agent.cooking.screen.l2.cooking_page import VK_ESCAPE, CookingPages, Page
from kpetit.agent.cooking.screen.l2.selected_dish import explore_button
from kpetit.agent.cooking.vision.warning import HQ_CANCEL_ROI, HQ_TITLE_ROI

# Short upper-centre toast, visible during the animation even when the menu is gone.
BACKPACK_TOAST_ROI = (365, 115, 550, 135)
BACKPACK_PHRASES = (
    "背包已满", "背包已滿", "请先清理背包", "請先清理背包",
    "inventoryisfull", "backpackisfull", "inventoryfull", "backpackfull",
)
SKIP_COOLDOWN = 0.18
SKIP_COOLDOWN_SCREENSHOT = 0.60  # the skip icon lingers while the result opens
REWARD_COOLDOWN = 0.40
STAGE2_COOLDOWN = 0.06
SUCCESS_ROI = (20, 20, 320, 72)  # 探索成功 / Khám phá thành công, top left
SUCCESS_TITLE_ROI = (110, 152, 420, 56)
SUCCESS_CONTINUE = (970, 420)
FIRST_COOK_ROI = (240, 534, 800, 60)  # 第一次做出了<菜>！ / Lần đầu nấu được <món>!
FIRST_COOK_CONTINUE = (640, 610)
FIRST_COOK_WORD = "第一次做出"


@dataclass(frozen=True)
class ResultPage:
    """A page after 开始烹饪 that reads: what it is, where to tap to go on, and the text naming the dish."""

    kind: Literal["success", "first_cook", "reward"]
    point: tuple[int, int]
    text: str = ""  # recipe_key of the title (success) or of the whole line (first_cook)

    def names(self, dish: str) -> bool:
        """The page says ``dish`` was made for the first time."""
        key = recipe_key(dish)
        if not key:
            return False
        if self.kind == "success":
            return self.text == key
        if self.kind == "first_cook":
            return self.text in (f"{FIRST_COOK_WORD}{key}", f"{FIRST_COOK_WORD}了{key}", f"{FIRST_COOK_WORD}{key}了")
        return False

    @property
    def dish(self) -> str:
        """The dish the page names, as read (for the log)."""
        if self.kind != "first_cook":
            return self.text
        rest = self.text[len(FIRST_COOK_WORD):]
        return rest[1:] if rest.startswith("了") else rest[:-1] if rest.endswith("了") else rest


class StartVision:
    """Holds only an L1 ``BasicOps``, the pages that the task has over it and the stable detectors, and whoever has more on his screen adds it.

    Every input aimed at a place names the picture it was aimed from (``basis``): L1 refuses it unsent (``Command.stale``) once
    that picture no longer holds. A single click hands that back to the layer above, which looks again and decides anew."""

    def __init__(self, ops: BasicOps, cooking_pages: CookingPages, vision: CookingVision | None = None):
        self._ops = ops
        self.task: Task = ops
        self.cooking_pages = cooking_pages
        self._scales = (1.0, 1.0)
        self.vision = vision or CookingVision(
            horizontal_scale_fn=lambda: self._scales[0],
            vertical_scale_fn=lambda: self._scales[1],
        )

    @property
    def ready(self) -> bool:
        return self.vision.auto_cook_ready

    def _check_stop(self) -> None:
        if self._ops.stopped:
            raise TaskStopped("任务已停止")

    def observe(self) -> Observation:
        observation = self._ops.observe()
        self._scales = observation.scales
        return observation

    def _use(self, observation: Observation) -> None:
        self._scales = observation.scales

    def current(self, observation: Observation) -> bool:
        """Nothing recorded since ``observation`` was taken: no input from any component and no
        focus change (``BasicOps.is_current``). It does not say the picture is unchanged."""
        return self._ops.is_current(observation)

    # ── the screen itself ───────────────────────────────────────────────
    def mode(self, observation: Observation) -> Page | None:
        """Which page of the cooking screen is open (``CookingPages.page``). None when none of them reads, as under a page that covers
        it."""
        return self.cooking_pages.page(observation)

    def _ocr_cook_button(self, observation: Observation) -> CookStartButton | None:
        """Vietnamese/localized OCR + HSV pill fallback when CN/EN templates do not match."""
        frame = observation.frame
        hud_roi_fn = getattr(self.vision, "hud_roi", None)
        if not isinstance(frame, np.ndarray) or frame.ndim != 3 or not callable(hud_roi_fn):
            return None
        roi_val = hud_roi_fn(COOK_START_BTN_ROI, vertical_anchors=(720,))
        if not isinstance(roi_val, tuple) or len(roi_val) != 4:
            return None
        rx, ry, rw, rh = roi_val
        rx = max(0, rx - 30)
        rw = min(frame.shape[1] - rx, rw + 40)
        if frame.shape[0] < ry + rh or rw < 40 or rh < 24:
            return None
        crop_bgr = frame[ry : ry + rh, rx : rx + rw]
        hsv = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2HSV)
        hue_ok = (hsv[:, :, 0] >= 15) & (hsv[:, :, 0] <= 32)
        yellow_ratio = float(
            (hue_ok & (hsv[:, :, 1] >= COOK_START_YELLOW_MIN_SAT) & (hsv[:, :, 2] >= COOK_START_BRIGHT_MIN_VAL)).mean()
        )
        dimmed_ratio = float(
            (
                hue_ok
                & (hsv[:, :, 1] >= COOK_START_DIMMED_MIN_SAT)
                & (hsv[:, :, 2] >= COOK_START_DIMMED_MIN_VAL)
                & (hsv[:, :, 2] < COOK_START_BRIGHT_MIN_VAL)
            ).mean()
        )
        # Skip OCR on random non-button frames unless a yellow or muted-grey pill is present.
        grey_ratio = float(((hsv[:, :, 1] <= 45) & (hsv[:, :, 2] >= 75) & (hsv[:, :, 2] <= 215)).mean())
        if (yellow_ratio + dimmed_ratio) < 0.12 and grey_ratio < 0.25:
            return None
        read_fn = getattr(self._ops, "read", None)
        if not callable(read_fn):
            return None
        hits = read_fn(frame, (rx, ry, rw, rh), min_score=0.0, anchor="world")
        label = text_key(" ".join(hit.text.strip() for hit in hits if getattr(hit, "text", "").strip()))
        if not label:
            return None
        cx, cy = int(rx + rw // 2), int(ry + rh // 2)
        if "食材不足" in label:
            return CookStartButton(
                click_point=(cx, cy),
                box=(rx, ry, rw, rh),
                score=0.80,
                yellow_ratio=0.0,
                enabled=False,
                kind="insufficient",
            )
        if "开始烹饪" in label:
            enabled = yellow_ratio >= COOK_START_YELLOW_MIN_RATIO * 0.65
            return CookStartButton(
                click_point=(cx, cy),
                box=(rx, ry, rw, rh),
                score=0.80,
                yellow_ratio=yellow_ratio,
                enabled=enabled,
                kind="start",
                dimmed_yellow_ratio=dimmed_ratio,
            )
        return None

    def button(self, observation: Observation) -> CookStartButton | None:
        """``开始烹饪`` (or its 食材不足 fork); None away from the cooking screen."""
        self._use(observation)
        hit = self.vision.detect_cook_button(observation.frame)
        return hit if hit is not None else self._ocr_cook_button(observation)

    def slots(self, observation: Observation, max_quality: str) -> SlotSafetyReport:
        """The round slots over it, with what goes into the dish."""
        self._use(observation)
        return self.vision.inspect_slots(observation.frame, max_quality=max_quality)

    def warning(self, observation: Observation, *, structural: bool = False) -> Question | None:
        """What the game asks over the cooking screen, whichever question it is. ``structural`` also accepts the dialog's
        frame alone, for the moments after a click when its text is still fading."""
        self._use(observation)
        hit = self.vision.detect_question(observation.frame, allow_structural_fallback=structural)
        if hit is not None or structural:
            return hit
        # Localized (Vietnamese) HQ warning dialog keeps the exact dark header + cream body +
        # dual dark buttons layout. Confirm via OCR when structural bands match.
        cand = self.vision.detect_question(observation.frame, allow_structural_fallback=True)
        if cand is None:
            return None
        panel_roi_fn = getattr(self.vision, "panel_roi", None)
        read_fn = getattr(self._ops, "read", None)
        if not callable(panel_roi_fn) or not callable(read_fn):
            return None
        for base_roi, keywords in ((HQ_TITLE_ROI, ("高品质",)), (HQ_CANCEL_ROI, ("取消", "开始烹饪"))):
            roi_val = panel_roi_fn(base_roi, vertical_anchors=(360,))
            if not isinstance(roi_val, tuple) or len(roi_val) != 4:
                continue
            hits = read_fn(observation.frame, roi_val, min_score=0.0, anchor="world")
            joined = text_key(" ".join(h.text.strip() for h in hits if getattr(h, "text", "").strip()))
            if any(kw in joined for kw in keywords):
                return cand
        return None

    def click(self, observation: Observation, point: tuple[int, int], *, delay: float = 0.35) -> Command:
        """Click ``point``, decided on ``observation``. Stale: nothing was sent; look again."""
        return self._ops.click(*point, post_delay=delay, basis=observation)

    def start(self, observation: Observation, button: CookStartButton | Question) -> Command:
        """Click 开始烹饪 found on ``observation``, on the menu or as the yes to what the game asks.
        Stale: nothing was sent; look again and check again before clicking."""
        if isinstance(button, CookStartButton):
            return self._ops.click(*button.click_point, post_delay=0.18, basis=observation)
        return self._ops.click(*button.confirm_point, post_delay=0.25, basis=observation)

    def dismiss_warning(self, observation: Observation, warning: Question) -> None:
        """Click 取消 on what the game asks on ``observation``, and once more if that is
        still open. A stale click is aimed again from a new picture, at most ``STALE_LOOKS`` times."""
        looks = STALE_LOOKS
        for attempt in range(2):
            if attempt:
                self._check_stop()
                observation = self.observe()
                found = self.warning(observation, structural=True)
                if found is None:
                    return
                warning = found
            while self._ops.click(*warning.cancel_point, post_delay=0.35, basis=observation).stale:
                if looks <= 0:
                    self._ops.log(f"{warning.name}的画面一再过期，没有按旧画面点击「取消」。")
                    return
                looks -= 1
                self._check_stop()
                observation = self.observe()
                found = self.warning(observation, structural=True)
                if found is None:
                    return
                warning = found

    # ── what shows on the pages after it ────────────────────────────────
    def skip_badge(self, observation: Observation) -> bool:
        """The cutscene's skip badge, away from the cooking screen."""
        if self.button(observation) is not None:
            return False
        return self.vision.detect_skip(observation.frame) is not None

    def result(self, observation: Observation) -> ResultPage | None:
        """A page that reads."""
        frame = observation.frame
        button = self.button(observation)  # also binds the scales for the detectors below
        reward = self.vision.detect_reward(frame)
        if reward is not None:
            return ResultPage("reward", reward.click_point)
        if button is not None or self.vision.detect_explore_button(frame) is not None or explore_button(self._ops, observation) is not None:
            return None
        if shows_reward(frame, observation.scales, self._ops.read):
            return ResultPage("reward", SAFE_CONTINUE_CLICK)

        def read_ui(roi: tuple[int, int, int, int]) -> str:
            return text_key(" ".join(hit.text.strip() for hit in self._ops.read(frame, roi, anchor="auto") if hit.text.strip()))

        def read_dish(roi: tuple[int, int, int, int]) -> str:
            return recipe_key(" ".join(hit.text.strip() for hit in self._ops.read(frame, roi, anchor="auto") if hit.text.strip()))

        if "探索成功" in read_ui(SUCCESS_ROI):
            return ResultPage("success", SUCCESS_CONTINUE, read_dish(SUCCESS_TITLE_ROI))
        message = read_ui(FIRST_COOK_ROI)
        if message.startswith(FIRST_COOK_WORD):
            return ResultPage("first_cook", FIRST_COOK_CONTINUE, message)
        return None

    def result_title(self, observation: Observation) -> Literal["miracle_feast", "perfect"] | None:
        self._use(observation)
        return self.vision.detect_result_title(observation.frame)

    def backpack_full(self, observation: Observation) -> bool:
        hits = self._ops.read(observation.frame, BACKPACK_TOAST_ROI, min_score=0.0, anchor="auto")
        joined_raw = " ".join(hit.text.strip() for hit in hits if hit.text.strip())
        compact_raw = "".join(joined_raw.split()).casefold()
        normalized = text_key(joined_raw)
        return any(phrase in compact_raw or phrase in normalized for phrase in BACKPACK_PHRASES)

    # ── past them, one at a time ────────────────────────────────────────
    def escape(self) -> Command:
        return self._ops.press(VK_ESCAPE, post_delay=0.2)

    def tap_continue(self, observation: Observation) -> Command:
        """Tap where a page goes on that nobody can read (proficiency, a level up): only for a page over the cooking screen,
        which any tap moves on."""
        return self._ops.click_panel(*SAFE_CONTINUE_CLICK, post_delay=0.3, basis=observation)

    # ── past them, as fast as they go ───────────────────────────────────
    def skipper(self, *, screenshots: bool) -> CookingSkipController:
        """Cutscene, rapid-click and reward stages of one round (``CookingSkipController``),
        armed for the whole round: the task clicked 开始烹饪 itself."""
        return CookingSkipController(
            self.vision,
            require_menu_gate=False,
            skip_cooldown=SKIP_COOLDOWN_SCREENSHOT if screenshots else SKIP_COOLDOWN,
            stage2_cooldown=STAGE2_COOLDOWN,
            reward_cooldown=REWARD_COOLDOWN,
        )

    def skip_step(self, skipper: CookingSkipController, observation: Observation, now: float) -> CutsceneStep:
        self._use(observation)
        return skipper.step(observation.frame, now, tab_visible=False, foreground=True,
                            allow_standalone_reward=True, check_menu_guards=False)

    def skip(self, observation: Observation, decision: CutsceneStep) -> Command:
        """Esc past the cutscene; tap the safe blank spot on the showcase and reward pages, as
        decided on ``observation`` (stale: nothing was sent, decide again on a new picture)."""
        if decision.kind == "skip":
            return self._ops.press(VK_ESCAPE, post_delay=0.08)
        return self._ops.click_panel(*SAFE_CONTINUE_CLICK, post_delay=0.02 if decision.kind == "stage2" else 0.08,
                                     basis=observation)

    def blind_skip(self, skipper: CookingSkipController, now: float) -> CutsceneStep:
        """Esc without having seen the skip badge, then run the round on as if it had been seen:
        the showcase gets the usual rapid taps and the reward page its dismissal."""
        decision = CutsceneStep("esc", "skip", cooldown=skipper.skip_cooldown)
        self._ops.press(VK_ESCAPE, post_delay=0.08)
        skipper.on_acted(decision, now)
        return decision
