"""Registers ``kpetit.next.value_cook``."""

from __future__ import annotations

from maa.custom_action import CustomAction

from kpetit.agent.client_config import parse_custom_param
from kpetit.agent.next.l1 import runtime_adapter
from kpetit.agent.next.l4.cooking_value_cook import value_cook_task
from kpetit.agent.registration import agent_action

from . import cooking


def assemble(context) -> cooking.Kitchen:
    return cooking.kitchen(runtime_adapter.runtime_ops(context))


@agent_action("kpetit.next.value_cook")
class ValueCookNextAction(CustomAction):
    def run(self, context, argv):
        params = parse_custom_param(argv.custom_action_param, "性价比做饭参数")
        return value_cook_task(assemble(context), params)
