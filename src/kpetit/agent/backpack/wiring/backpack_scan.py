"""Registers ``kpetit.next.bag_scan``."""

from __future__ import annotations

from maa.custom_action import CustomAction

from kpetit.agent.backpack.l2.backpack import BackpackVision
from kpetit.agent.backpack.l3.backpack import BackpackMacros
from kpetit.agent.backpack.l4.backpack_scan import backpack_scan_task
from kpetit.agent.client_config import parse_custom_param
from kpetit.agent.layers.l1 import runtime_adapter
from kpetit.agent.registration import agent_action
from kpetit.agent.shared.item_lists import backpack_goods, living_items


def assemble(context) -> BackpackMacros:
    return BackpackMacros(BackpackVision(runtime_adapter.runtime_ops(context)), {**backpack_goods(), **living_items()})


@agent_action("kpetit.next.bag_scan")
class BackpackScanAction(CustomAction):
    def run(self, context, argv):
        params = parse_custom_param(argv.custom_action_param, "背包扫描参数")
        return backpack_scan_task(assemble(context), params)
