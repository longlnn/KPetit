"""Registers ``kpetit.neighbor_scan``."""

from __future__ import annotations

from maa.custom_action import CustomAction

from kpetit.agent.client_config import parse_custom_param
from kpetit.agent.layers.l1 import runtime_adapter
from kpetit.agent.neighbors.gifts import gift_icons, neighbor_gifts
from kpetit.agent.neighbors.l2.neighbors import NeighborVision
from kpetit.agent.neighbors.l3.neighbors import NeighborMacros
from kpetit.agent.neighbors.l4.neighbor_scan import neighbor_scan_task
from kpetit.agent.registration import agent_action


def assemble(context) -> NeighborMacros:
    return NeighborMacros(NeighborVision(runtime_adapter.runtime_ops(context), gift_icons()), neighbor_gifts())


@agent_action("kpetit.neighbor_scan")
class NeighborScanAction(CustomAction):
    def run(self, context, argv):
        params = parse_custom_param(argv.custom_action_param, "友邻喜好扫描参数")
        return neighbor_scan_task(assemble(context), params)
