from __future__ import annotations

from maa.custom_action import CustomAction

from kpetit.agent.action.assist.hands import Hands
from kpetit.agent.action.assist.kinds import KINDS
from kpetit.agent.action.assist.loop import Loop
from kpetit.agent.registration import agent_action


@agent_action("kpetit.exploration")
class ExplorationAction(CustomAction):
    def run(self, context, argv):
        del argv
        return Loop(Hands(context), KINDS).run()
