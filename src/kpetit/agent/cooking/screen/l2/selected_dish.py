"""What the cooking screen says of the dish that is selected in the recipe list: its name and its proficiency on the centre panel, and
at the lower right how it stands with it (``DishStatus``) and the button that leads on. 开始烹饪, which cooks it there, is the stove's."""

from __future__ import annotations

from collections.abc import Collection
from typing import Literal

import cv2
import numpy as np

from kpetit.agent.cooking.names import PROFICIENCY_NAMES, recipe_key
from kpetit.agent.cooking.vision.buttons import COOK_START_BTN_ROI, CookStartButton, buttons_at
from kpetit.agent.cooking.vision.recipe_cards import dish_title_roi
from kpetit.agent.layers.l1 import BasicOps, Observation
from kpetit.agent.layers.l1.ops import text_key

TITLE_ROI = (420, 165, 310, 62)  # widened for multi-word Vietnamese dish titles
PROFICIENCY_ROI = (475, 245, 220, 36)  # widened for Vietnamese proficiency labels
# What the game prints in the action area of the selected dish (#352's ``classify_status``):
# ``今日熟练度已满`` above a still-active 开始烹饪, 探索菜肴 for a dish not learned yet,
# 食材不足 for one whose ingredients are gone.
DAILY_FULL_MARKERS = ("今日熟练度已满", "今日提升熟练度已达上限", "今日熟練度已滿", "今日提升熟練度已達上限")
STATUS_ABOVE_BUTTON = 70  # px of the action area above the button box that the status line can use

DishStatus = Literal["cookable", "daily_full", "unlearned", "no_ingredients", "unknown"]


def selected_dish(ops: BasicOps, observation: Observation, names: Collection[str]) -> str | None:
    """The dish named on the centre panel, between the recipe list and 开始烹饪, if it is one of ``names``."""
    roi = dish_title_roi(TITLE_ROI, *observation.scales)
    for zoom in (1.0, 2.0):
        hits = ops.read(observation.frame, roi, zoom=zoom)
        joined = recipe_key(" ".join(hit.text.strip() for hit in hits if hit.text.strip()))
        if joined in names:
            return joined
        for hit in hits:
            name = recipe_key(hit.text)
            if name in names:
                return name
    return None


def selected_proficiency(ops: BasicOps, observation: Observation) -> int | None:
    """The proficiency of the dish on the centre panel, 1 入门 to 4 完美; None when it does not read there."""
    levels = {text_key(word): level for level, word in PROFICIENCY_NAMES.items() if level}
    roi = dish_title_roi(PROFICIENCY_ROI, *observation.scales)
    for zoom in (1.0, 2.0):
        hits = ops.read(observation.frame, roi, zoom=zoom)
        joined = text_key(" ".join(hit.text.strip() for hit in hits if hit.text.strip()))
        if (level := levels.get(joined)) is not None:
            return level
        for hit in hits:
            if (level := levels.get(text_key(hit.text))) is not None:
                return level
    return None


def dish_status(ops: BasicOps, observation: Observation, button: CookStartButton | None) -> DishStatus | None:
    """The game's verdict on it, read around its action button: 开始烹饪 (or its 食材不足 fork) when that shows, else 探索菜肴.
    None when neither does: the cooking screen is not up."""
    if button is None:
        return "unlearned" if explore_button(ops, observation) is not None else None
    if button.kind == "insufficient":
        return "no_ingredients"
    x, y, w, h = button.box
    top = max(0, y - round(STATUS_ABOVE_BUTTON * observation.scales[1]))
    text = text_key(" ".join(hit.text.strip() for hit in ops.read(
        observation.frame, (max(0, x - 40), top, w + 80, y + h - top), min_score=0.0) if hit.text.strip()))
    if any(text_key(marker) in text for marker in DAILY_FULL_MARKERS):
        return "daily_full"
    return "cookable" if button.enabled else "unknown"


def explore_button(ops: BasicOps, observation: Observation) -> tuple[int, int] | None:
    """Where 探索菜肴 is (frame px), in place of 开始烹饪 for a dish not learned yet; None when it is not shown."""
    detector = buttons_at(observation.scales)
    hit = detector.detect_explore_button(observation.frame)
    if hit is not None:
        return (int(hit.click_point[0]), int(hit.click_point[1]))
    frame = observation.frame
    if not isinstance(frame, np.ndarray) or frame.ndim != 3:
        return None
    rx, ry, rw, rh = detector.hud_roi(COOK_START_BTN_ROI, vertical_anchors=(720,))
    rx = max(0, rx - 30)
    rw = min(frame.shape[1] - rx, rw + 40)
    if frame.shape[0] < ry + rh or rw < 40 or rh < 24:
        return None
    crop_bgr = frame[ry : ry + rh, rx : rx + rw]
    hsv = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2HSV)
    teal = (
        (hsv[:, :, 0] >= 75) & (hsv[:, :, 0] <= 110)
        & (hsv[:, :, 1] >= 70) & (hsv[:, :, 2] >= 100)
    )
    if float(teal.mean()) < 0.12:
        return None
    hits = ops.read(frame, (rx, ry, rw, rh), min_score=0.0, anchor="world")
    label = text_key(" ".join(h.text.strip() for h in hits if h.text.strip()))
    if "探索菜肴" in label:
        return (int(rx + rw // 2), int(ry + rh // 2))
    return None
